// src/lib/opinet.ts

import 'server-only';
import { cacheLife } from 'next/cache';
import type { Station, StationsResult } from '@/components/near-fuel/stations';
import { STATIONS_LIFE } from '@/constants/stations';
import type { Coords } from '@/hooks/useGeolocation';
import { METERS_PER_KM } from './distance';
import { ApiError, getErrorType, requestKakaoLocal } from './kakao-local';
import { toKatec, toWgs84 } from './katec';
import { sortStations } from './sort-stations';

interface OpinetStation {
  UNI_ID: string;
  // 상표 코드
  POLL_DIV_CD: string;
  // 상호
  OS_NM: string;
  // 가격 원
  PRICE: number;
  // 거리 m
  DISTANCE: number;
  // KATEC 좌표
  GIS_X_COOR: number;
  GIS_Y_COOR: number;
}

const API_URL = 'https://www.opinet.co.kr/api/aroundAll.do';
// 요청 제한 시간 ms
const TIMEOUT = 5000;
// 조회 반경 m
const RADIUS = 3000;
// 휘발유
const PRODUCT = 'B027';
// 가격순
const SORT = '1';
// 카카오 주유소, 충전소 분류 코드
const KAKAO_CATEGORY = 'OL7';
// 카카오 분류 이름의 주유소 구분 글자
const KAKAO_GAS_NAME = '주유소';
// 카카오 확인 요청 결과 개수
const KAKAO_SIZE = 15;
// 저장 시간 초, revalidate는 expire보다 1분 짧은 값
const CACHE_LIFE = Object.freeze({
  revalidate: STATIONS_LIFE - 60,
  expire: STATIONS_LIFE,
});
// 상표 코드별 BRANDS value
const BRAND_VALUES: Record<string, string> = Object.freeze({
  SKE: 'sk-energy',
  GSC: 'gs-caltex',
  SOL: 's-oil',
  HDO: 'hyundai-oilbank',
  RTE: 'altteul',
  RTO: 'altteul',
  RTX: 'altteul',
  NHO: 'altteul',
  ETC: 'own-brand',
});

// 오피넷 반경 내 주유소 요청
async function requestOpinet(position: Coords): Promise<OpinetStation[]> {
  const apiKey = process.env.OPINET_API_KEY;

  if (!apiKey) throw new ApiError('missing_env');

  const { x, y } = toKatec(position);
  const params = new URLSearchParams({
    code: apiKey,
    out: 'json',
    x: String(x),
    y: String(y),
    radius: String(RADIUS),
    prodcd: PRODUCT,
    sort: SORT,
  });
  const response = await fetch(`${API_URL}?${params}`, {
    signal: AbortSignal.timeout(TIMEOUT),
  });

  if (!response.ok) throw new ApiError(`http_${response.status}`);

  const stations = (await response.json())?.RESULT?.OIL;

  if (!Array.isArray(stations)) throw new ApiError('invalid_response');

  return stations;
}

// 카카오 검색 기준 반경 내 주유소 유무
async function hasKakaoStation({ lat, lng }: Coords) {
  const { documents } = await requestKakaoLocal<{
    documents: { category_name: string }[];
  }>('search/category', {
    category_group_code: KAKAO_CATEGORY,
    x: String(lng),
    y: String(lat),
    radius: String(RADIUS),
    size: String(KAKAO_SIZE),
  });

  return documents.some(({ category_name: name }) =>
    name.includes(KAKAO_GAS_NAME),
  );
}

// 오피넷 응답을 주유소 항목으로 변환
function toStation(station: OpinetStation): Station {
  const brand = BRAND_VALUES[station.POLL_DIV_CD];

  return {
    id: station.UNI_ID,
    name: station.OS_NM,
    value: station.PRICE,
    filterValues: brand ? [brand] : [],
    distance: station.DISTANCE / METERS_PER_KM,
    ...toWgs84({ x: station.GIS_X_COOR, y: station.GIS_Y_COOR }),
  };
}

// 주유소 목록 조회, 좌표별 결과 저장
export async function getGasStations(
  position: Coords,
): Promise<StationsResult> {
  'use cache: remote';
  cacheLife(CACHE_LIFE);

  try {
    const stations = await requestOpinet(position);
    const fetchedAt = new Date().toISOString();

    // 잘못된 키의 빈 배열 구분
    if (stations.length === 0 && (await hasKakaoStation(position))) {
      throw new ApiError('empty_response');
    }

    return {
      fetchedAt,
      stations: sortStations(
        'gas',
        stations.filter(({ PRICE }) => PRICE > 0).map(toStation),
      ),
    };
  } catch (error) {
    const type = getErrorType(error);

    console.error(`주유소 조회 실패: ${type}`);

    // 실패 결과 저장 방지
    throw new ApiError(type);
  }
}
