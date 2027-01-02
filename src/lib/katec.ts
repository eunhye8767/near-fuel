// src/lib/katec.ts

import 'server-only';
import proj4 from 'proj4';
import type { Coords } from '@/hooks/useGeolocation';

interface KatecCoords {
  x: number;
  y: number;
}

const WGS84 = 'EPSG:4326';
// 오피넷 좌표계
const KATEC =
  '+proj=tmerc +lat_0=38 +lon_0=128 +k=0.9999 +x_0=400000 +y_0=600000 +ellps=bessel +units=m +towgs84=-115.80,474.99,674.11,1.16,-2.31,-1.63,6.43 +no_defs';
const converter = proj4(WGS84, KATEC);

// WGS84 좌표를 KATEC로 변환
export function toKatec({ lat, lng }: Coords): KatecCoords {
  const [x, y] = converter.forward([lng, lat]);

  return { x, y };
}

// KATEC 좌표를 WGS84로 변환
export function toWgs84({ x, y }: KatecCoords): Coords {
  const [lng, lat] = converter.inverse([x, y]);

  return { lat, lng };
}
