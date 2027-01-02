// src/lib/kakao-local.ts

import 'server-only';
import type { Coords } from '@/hooks/useGeolocation';

const API_URL = 'https://dapi.kakao.com/v2/local';
// 요청 제한 시간 ms
const TIMEOUT = 5000;
const MAX_LAT = 90;
const MAX_LNG = 180;

// name에 오류 종류 지정
class KakaoLocalError extends Error {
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

// 요청 주소의 lat, lng 읽기
export function readCoords(searchParams: URLSearchParams): Coords | null {
  const lat = readDegree(searchParams.get('lat'), MAX_LAT);
  const lng = readDegree(searchParams.get('lng'), MAX_LNG);

  return lat === null || lng === null ? null : { lat, lng };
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

  if (!apiKey) throw new KakaoLocalError('missing_env');

  const response = await fetch(
    `${API_URL}/${path}.json?${new URLSearchParams(params)}`,
    {
      headers: { Authorization: `KakaoAK ${apiKey}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT),
    },
  );

  if (!response.ok) throw new KakaoLocalError(`http_${response.status}`);

  return response.json();
}
