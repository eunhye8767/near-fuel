// src/components/near-fuel/query.ts

import { environmentManager } from '@tanstack/react-query';
import type { Coords } from '@/hooks/useGeolocation';

// 1시간 ms
export const HOUR = 60 * 60 * 1000;
// 조회 실패 시 다시 요청 횟수
export const RETRY = 1;

// 조회 결과 보관 시간 ms
export function getGcTime() {
  // 서버 타이머 생성 방지
  return environmentManager.isServer() ? Infinity : HOUR;
}

// 서버 요청
export async function requestJson<T>(
  path: string,
  params: Record<string, string>,
  signal: AbortSignal,
): Promise<T> {
  const response = await fetch(`${path}?${new URLSearchParams(params)}`, {
    signal,
  });

  if (!response.ok) throw new Error(`${path} ${response.status}`);

  return response.json();
}

// 요청 주소의 lat, lng
export function getCoordsParams({ lat, lng }: Coords) {
  return { lat: String(lat), lng: String(lng) };
}
