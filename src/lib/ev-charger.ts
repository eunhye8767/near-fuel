// src/lib/ev-charger.ts

import 'server-only';
import { cacheLife } from 'next/cache';
import type { Station, StationsResult } from '@/components/near-fuel/stations';
import { EV_TYPES } from '@/constants/ev-type';
import { STATIONS_CACHE_LIFE } from '@/constants/stations';
import type { Coords } from '@/hooks/useGeolocation';
import { getDistance, moveCoords } from './distance';
import {
  ApiError,
  getErrorType,
  parseCoords,
  requestKakaoLocal,
} from './kakao-local';
import { requestAll } from './request-all';
import { sortStations } from './sort-stations';

interface Charger {
  // 충전소 id
  statId: string;
  // 충전소 이름
  statNm: string;
  // 충전 타입 코드
  chgerType: string;
  addr: string;
  lat: string;
  lng: string;
  // 충전 용량 kW
  output: string;
  // 이용 제한 여부
  limitYn: string;
  // 삭제 여부
  delYn: string;
}

interface ChargerPage {
  resultCode: string;
  // 시군구의 전체 충전기 수
  totalCount: number;
  items: { item: Charger[] };
}

// 기준 위치부터의 거리를 계산하기 전 충전소
type RegionStation = Omit<Station, 'distance'>;

interface RegionDocument {
  // B 법정동, H 행정동
  region_type: string;
  code: string;
  // 시도, 바다는 빈 글자
  region_1depth_name: string;
  // 시군구
  region_2depth_name: string;
}

const API_URL = 'https://apis.data.go.kr/B552584/EvCharger/getChargerInfo';
// 요청 제한 시간 ms
const TIMEOUT = 10000;
// 정상 결과 코드
const SUCCESS_CODE = '00';
// 한 페이지의 충전기 수
const PAGE_SIZE = 2000;
// 이용 제한, 삭제 항목의 해당 값
const YES = 'Y';
// 조회 반경 km
const RADIUS = 3;
// 시군구를 확인할 좌표의 거리 km
const REGION_DISTANCES = [RADIUS / 2, RADIUS];
// 시군구를 확인할 좌표의 방향, 북쪽 기준 시계 방향 각도
const REGION_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
// 카카오 응답의 법정동 구분 값
const LEGAL_REGION = 'B';
// 법정동 코드의 시군구 자릿수
const REGION_CODE_LENGTH = 5;
// 일반구의 시군구 이름 형식, 예: 수원시 장안구
const CITY_DISTRICT_NAME = /^\S+시 \S+구$/;
// 충전 타입 코드별 EV_TYPES value
const TYPE_VALUES: Record<string, string[]> = Object.freeze({
  '01': ['chademo'],
  '02': ['ac'],
  '03': ['chademo'],
  '04': ['dc-combo'],
  '05': ['dc-combo', 'chademo'],
  '06': ['dc-combo', 'chademo'],
  '08': ['dc-combo'],
  '09': ['nacs'],
  '10': ['dc-combo', 'nacs'],
});
// API 주소의 시도 이름별 카카오 지번 주소의 시도 이름
const SIDO_NAMES: Record<string, string> = Object.freeze({
  서울특별시: '서울',
  서울시: '서울',
  부산광역시: '부산',
  부산시: '부산',
  대구광역시: '대구',
  대구시: '대구',
  인천광역시: '인천',
  인천시: '인천',
  대전광역시: '대전',
  대전시: '대전',
  울산광역시: '울산',
  울산시: '울산',
  세종시: '세종특별자치시',
  세종: '세종특별자치시',
  경기도: '경기',
  강원도: '강원특별자치도',
  강원: '강원특별자치도',
  충청북도: '충북',
  충청남도: '충남',
  전라북도: '전북특별자치도',
  전북: '전북특별자치도',
  전라남도: '전남광주통합특별시',
  전남: '전남광주통합특별시',
  광주광역시: '전남광주통합특별시',
  광주: '전남광주통합특별시',
  경상북도: '경북',
  경상남도: '경남',
  제주도: '제주특별자치도',
  제주: '제주특별자치도',
});

// 시군구의 충전기 한 페이지 요청
async function requestPage(
  zscode: string,
  pageNo: number,
): Promise<ChargerPage> {
  const apiKey = process.env.EV_API_KEY;

  if (!apiKey) throw new ApiError('missing_env');

  const params = new URLSearchParams({
    serviceKey: apiKey,
    zscode,
    numOfRows: String(PAGE_SIZE),
    pageNo: String(pageNo),
    dataType: 'JSON',
  });
  const response = await fetch(`${API_URL}?${params}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT),
  });

  if (!response.ok) throw new ApiError(`http_${response.status}`);

  const page = await response.json();

  if (page?.resultCode !== SUCCESS_CODE || !Array.isArray(page.items?.item)) {
    throw new ApiError('invalid_response');
  }

  return page;
}

// 시군구의 전체 충전기 요청
async function requestChargers(zscode: string) {
  const firstPage = await requestPage(zscode, 1);
  const { totalCount } = firstPage;

  if (!totalCount) throw new ApiError('empty_response');

  const restCount = Math.ceil(totalCount / PAGE_SIZE) - 1;
  const restPages = await Promise.all(
    Array.from({ length: restCount }, (_, index) =>
      requestPage(zscode, index + 2),
    ),
  );
  const chargers = [firstPage, ...restPages].flatMap(({ items }) => items.item);

  // 일부만 받은 목록 반환 방지
  if (chargers.length < totalCount) throw new ApiError('partial_response');

  return chargers;
}

// 이용 제한, 삭제 대상이 아니고 좌표가 유효한 충전기 여부
function isAvailable({ limitYn, delYn, lat, lng }: Charger) {
  return limitYn !== YES && delYn !== YES && parseCoords(lat, lng) !== null;
}

// 같은 충전소의 충전기를 충전소 항목으로 변환
function toStation(chargers: Charger[]): RegionStation {
  const [{ statId, statNm, addr, lat, lng }] = chargers;
  const types = chargers.flatMap(
    ({ chgerType }) => TYPE_VALUES[chgerType] ?? [],
  );

  return {
    id: statId,
    name: statNm.trim(),
    value: Math.max(...chargers.map(({ output }) => Number(output) || 0)),
    filterValues: EV_TYPES.map(({ value }) => value).filter((value) =>
      types.includes(value),
    ),
    // 첫 단어인 시도 이름만 변경
    address: addr.trim().replace(/^\S+/, (name) => SIDO_NAMES[name] ?? name),
    lat: Number(lat),
    lng: Number(lng),
  };
}

// 충전기 목록을 충전소별로 묶어 변환, 충전 용량이 없는 충전소 제외
function toStations(chargers: Charger[]) {
  const groups = new Map<string, Charger[]>();

  chargers.filter(isAvailable).forEach((charger) => {
    const group = groups.get(charger.statId);

    if (group) group.push(charger);
    else groups.set(charger.statId, [charger]);
  });

  return [...groups.values()].map(toStation).filter(({ value }) => value > 0);
}

// 시군구의 충전소 목록 조회, 시군구 코드별 결과 저장
async function getRegionStations(zscode: string) {
  'use cache: remote';
  cacheLife(STATIONS_CACHE_LIFE);

  try {
    const chargers = await requestChargers(zscode);

    return {
      fetchedAt: new Date().toISOString(),
      stations: toStations(chargers),
    };
  } catch (error) {
    const type = getErrorType(error);

    console.error(`충전소 조회 실패: ${type}`);

    // 실패 결과 저장 방지
    throw new ApiError(type);
  }
}

// 좌표의 시군구 코드, 바다는 코드 없음
async function requestRegionCode({ lat, lng }: Coords) {
  const { documents } = await requestKakaoLocal<{
    documents: RegionDocument[];
  }>('geo/coord2regioncode', { x: String(lng), y: String(lat) });
  const region = documents.find(
    ({ region_type: type }) => type === LEGAL_REGION,
  );

  if (!region?.region_1depth_name) return undefined;

  const code = region.code.slice(0, REGION_CODE_LENGTH);

  // 일반구 코드를 시 단위 코드로 변경
  return CITY_DISTRICT_NAME.test(region.region_2depth_name)
    ? `${code.slice(0, -1)}0`
    : code;
}

// 기준 위치와 조회 반경 안 좌표의 시군구 코드 목록
async function getRegionCodes(position: Coords) {
  const points = REGION_DISTANCES.flatMap((distance) =>
    REGION_ANGLES.map((angle) => moveCoords(position, distance, angle)),
  );

  try {
    const codes = await requestAll([position, ...points], requestRegionCode);

    return [...new Set(codes)].filter((code) => code !== undefined);
  } catch (error) {
    console.error(`충전소 시군구 조회 실패: ${getErrorType(error)}`);

    throw error;
  }
}

// 충전소 목록 조회
export async function getEvStations(position: Coords): Promise<StationsResult> {
  const codes = await getRegionCodes(position);
  const regions = await Promise.all(
    codes.map((code) => getRegionStations(code)),
  );
  // 가장 이른 조회 시각
  const [fetchedAt = new Date().toISOString()] = regions
    .map((region) => region.fetchedAt)
    .sort();
  const stations = regions
    .flatMap((region) => region.stations)
    .map((station) => ({
      ...station,
      distance: getDistance(position, station),
    }))
    .filter(({ distance }) => distance <= RADIUS);

  return { fetchedAt, stations: sortStations('ev', stations) };
}
