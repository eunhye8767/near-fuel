// src/components/near-fuel/stations.ts

import { queryOptions, skipToken } from '@tanstack/react-query';
import type { StationItemBaseProps } from '@/components/station-item/StationItem';
import mockEvStations from '@/data/mock-ev-stations.json';
import type { Coords } from '@/hooks/useGeolocation';
import { roundCoords } from '@/lib/coords';
import { sortStations } from '@/lib/sort-stations';
import { getCoordsParams, getGcTime, HOUR, requestJson, RETRY } from './query';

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
  address?: string;
  lat: number;
  lng: number;
}

export interface StationsResult {
  // 조회 시각 ISO 문자열
  fetchedAt: string;
  stations: Station[];
}

// Mock 응답 지연 시간 ms
const MOCK_DELAY = 500;
// Mock 목록 좌표의 기준 위치
const MOCK_CENTER: Coords = Object.freeze({ lat: 37.4852, lng: 126.9014 });

// 충전소 Mock 목록
export const MOCK_EV_STATIONS: Station[] = sortStations(
  'ev',
  mockEvStations.map(({ types, power, ...station }) => ({
    ...station,
    value: power,
    filterValues: types,
  })),
);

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

// 충전소 목록 Mock 조회 요청
async function requestMockStations(position: Coords): Promise<StationsResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  return {
    fetchedAt: new Date().toISOString(),
    stations: moveStations(MOCK_EV_STATIONS, position),
  };
}

// 주유소, 충전소 목록 조회 요청
function requestStations(
  target: Target,
  position: Coords,
  signal: AbortSignal,
) {
  return target === 'gas'
    ? requestJson<StationsResult>(
        '/api/gas-stations',
        getCoordsParams(position),
        signal,
      )
    : requestMockStations(position);
}

// 주유소, 충전소 목록 조회 옵션, 기준 위치가 없으면 조회 제외
export function stationsQuery(target: Target, center?: Coords) {
  const position = center && roundCoords(center);

  return queryOptions({
    queryKey: ['near-fuel', 'stations', target, position],
    queryFn: position
      ? ({ signal }) => requestStations(target, position, signal)
      : skipToken,
    staleTime: HOUR,
    gcTime: getGcTime(),
    refetchInterval: HOUR,
    retry: RETRY,
  });
}
