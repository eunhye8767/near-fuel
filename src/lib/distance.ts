// src/lib/distance.ts

import type { Coords } from '@/hooks/useGeolocation';

export const METERS_PER_KM = 1000;
// 지구 평균 반지름 km
const EARTH_RADIUS = 6371;

// 각도를 라디안으로 변환
function toRadian(degree: number) {
  return (degree * Math.PI) / 180;
}

// 라디안을 각도로 변환
function toDegree(radian: number) {
  return (radian * 180) / Math.PI;
}

// 지정한 거리 km, 북쪽 기준 시계 방향 각도만큼 떨어진 좌표
export function moveCoords(
  { lat, lng }: Coords,
  distance: number,
  angle: number,
): Coords {
  const offset = toDegree(distance / EARTH_RADIUS);

  return {
    lat: lat + offset * Math.cos(toRadian(angle)),
    lng: lng + (offset * Math.sin(toRadian(angle))) / Math.cos(toRadian(lat)),
  };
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
