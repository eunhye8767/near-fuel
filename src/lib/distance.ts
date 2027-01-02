// src/lib/distance.ts

import type { Coords } from '@/hooks/useGeolocation';

export const METERS_PER_KM = 1000;
// 지구 평균 반지름 km
const EARTH_RADIUS = 6371;

// 각도를 라디안으로 변환
function toRadian(degree: number) {
  return (degree * Math.PI) / 180;
}

// 두 좌표 사이 직선 거리 km, 하버사인 공식
export function getDistance(from: Coords, to: Coords) {
  const latSin = Math.sin(toRadian(to.lat - from.lat) / 2);
  const lngSin = Math.sin(toRadian(to.lng - from.lng) / 2);
  const chord =
    latSin ** 2 +
    Math.cos(toRadian(from.lat)) * Math.cos(toRadian(to.lat)) * lngSin ** 2;

  return 2 * EARTH_RADIUS * Math.asin(Math.min(1, Math.sqrt(chord)));
}
