// src/lib/coords.ts

import type { Coords } from '@/hooks/useGeolocation';

// 조회 좌표의 소수점 자릿수, 약 100m 단위
const COORD_DIGITS = 3;

// 조회 좌표 반올림
export function roundCoords({ lat, lng }: Coords): Coords {
  return {
    lat: Number(lat.toFixed(COORD_DIGITS)),
    lng: Number(lng.toFixed(COORD_DIGITS)),
  };
}
