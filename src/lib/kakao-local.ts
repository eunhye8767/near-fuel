// src/lib/kakao-local.ts

import 'server-only';
import type { Coords } from '@/hooks/useGeolocation';

// 좌표의 주소 변환 결과
export interface CoordsDocument {
  // 지번 주소
  address: {
    address_name: string;
    // 시도
    region_1depth_name: string;
    // 시군구
    region_2depth_name: string;
    // 읍면동
    region_3depth_name: string;
  } | null;
  // 도로명 주소
  road_address: { address_name: string } | null;
}

const API_URL = 'https://dapi.kakao.com/v2/local';
// 요청 제한 시간 ms
const TIMEOUT = 5000;
const MAX_LAT = 90;
const MAX_LNG = 180;

// name에 오류 종류 지정
export class ApiError extends Error {
  constructor(type: string) {
    super(type);
    this.name = type;
  }
}

// 범위 안의 위도, 경도 값 읽기
function readDegree(value: string | null, max: number) {
  const degree = value?.trim() ? Number(value) : NaN;

  return Math.abs(degree) <= max ? degree : null;
}

// 글자로 된 위도, 경도를 좌표로 변환
export function parseCoords(
  latText: string | null,
  lngText: string | null,
): Coords | null {
  const lat = readDegree(latText, MAX_LAT);
  const lng = readDegree(lngText, MAX_LNG);

  return lat === null || lng === null ? null : { lat, lng };
}

// 요청 주소의 lat, lng 읽기
export function readCoords(searchParams: URLSearchParams) {
  return parseCoords(searchParams.get('lat'), searchParams.get('lng'));
}

// 로그에 출력할 오류 종류
export function getErrorType(error: unknown) {
  return error instanceof Error ? error.name : 'unknown';
}

// 카카오 로컬 API 요청
export async function requestKakaoLocal<T>(
  path: string,
  params: Record<string, string>,
): Promise<T> {
  const apiKey = process.env.KAKAO_REST_KEY;

  if (!apiKey) throw new ApiError('missing_env');

  const response = await fetch(
    `${API_URL}/${path}.json?${new URLSearchParams(params)}`,
    {
      headers: { Authorization: `KakaoAK ${apiKey}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT),
    },
  );

  if (!response.ok) throw new ApiError(`http_${response.status}`);

  return response.json();
}

// 좌표의 지번, 도로명 주소
export async function convertCoords({ lat, lng }: Coords) {
  const { documents } = await requestKakaoLocal<{
    documents: CoordsDocument[];
  }>('geo/coord2address', { x: String(lng), y: String(lat) });

  return documents.at(0);
}
