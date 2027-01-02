// src/components/near-fuel/stations.ts

import {
  environmentManager,
  queryOptions,
  skipToken,
} from '@tanstack/react-query';
import type { StationItemBaseProps } from '@/components/station-item/StationItem';
import mockEvStations from '@/data/mock-ev-stations.json';
import mockStations from '@/data/mock-stations.json';
import type { Coords } from '@/hooks/useGeolocation';

export type Target = StationItemBaseProps['target'];

export interface Station {
  id: string;
  name: string;
  // 주유소 가격, 충전소 최대 출력
  value: number;
  // 주유소 브랜드, 충전소 충전 타입 value 목록
  filterValues: string[];
  // 거리 km
  distance: number;
  address: string;
  lat: number;
  lng: number;
}

interface StationsResult {
  // 조회 시각 ISO 문자열
  fetchedAt: string;
  stations: Station[];
}

// 1시간 ms
export const HOUR = 60 * 60 * 1000;
// Mock 응답 지연 시간 ms
const MOCK_DELAY = 500;
// Mock 목록 좌표의 기준 위치
const MOCK_CENTER: Coords = Object.freeze({ lat: 37.4852, lng: 126.9014 });
// 조회 좌표의 소수점 자릿수, 약 100m 단위
const COORD_DIGITS = 3;

// 주유소, 충전소별 Mock 목록
export const MOCK_STATIONS: Record<Target, Station[]> = Object.freeze({
  gas: sortStations(
    'gas',
    mockStations.map(({ brand, price, ...station }) => ({
      ...station,
      value: price,
      filterValues: [brand],
    })),
  ),
  ev: sortStations(
    'ev',
    mockEvStations.map(({ types, power, ...station }) => ({
      ...station,
      value: power,
      filterValues: types,
    })),
  ),
});

// 주유소는 최저가순, 같은 가격은 가까운 순, 충전소는 가까운 순
export function sortStations(target: Target, stations: Station[]) {
  return [...stations].sort(
    (a, b) =>
      (target === 'gas' ? a.value - b.value : 0) || a.distance - b.distance,
  );
}

// 조회 결과 보관 시간 ms
export function getGcTime() {
  // 서버 타이머 생성 방지
  return environmentManager.isServer() ? Infinity : HOUR;
}

// 조회 좌표 반올림
export function roundCoords({ lat, lng }: Coords): Coords {
  return {
    lat: Number(lat.toFixed(COORD_DIGITS)),
    lng: Number(lng.toFixed(COORD_DIGITS)),
  };
}

// Mock 목록 좌표를 조회 위치 주변으로 이동
export function moveStations(stations: Station[], position: Coords) {
  const mockCenter = roundCoords(MOCK_CENTER);
  const latOffset = position.lat - mockCenter.lat;
  const lngOffset = position.lng - mockCenter.lng;

  return stations.map((station) => ({
    ...station,
    lat: station.lat + latOffset,
    lng: station.lng + lngOffset,
  }));
}

// 주유소, 충전소 목록 Mock 조회 요청
async function requestStations(
  target: Target,
  position: Coords,
): Promise<StationsResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  return {
    fetchedAt: new Date().toISOString(),
    stations: moveStations(MOCK_STATIONS[target], position),
  };
}

// 주유소, 충전소 목록 조회 옵션, 기준 위치가 없으면 조회 제외
export function stationsQuery(target: Target, center?: Coords) {
  const position = center && roundCoords(center);

  return queryOptions({
    queryKey: ['near-fuel', 'stations', target, position],
    queryFn: position ? () => requestStations(target, position) : skipToken,
    staleTime: HOUR,
    gcTime: getGcTime(),
    refetchInterval: HOUR,
  });
}
