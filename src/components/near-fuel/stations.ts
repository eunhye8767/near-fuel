// src/components/near-fuel/stations.ts

import { queryOptions, skipToken } from '@tanstack/react-query';
import type { StationItemBaseProps } from '@/components/station-item/StationItem';
import type { Coords } from '@/hooks/useGeolocation';
import { roundCoords } from '@/lib/coords';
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

// 주유소, 충전소별 목록 조회 경로
const STATIONS_PATHS: Record<Target, string> = Object.freeze({
  gas: '/api/gas-stations',
  ev: '/api/ev-stations',
});

// 주유소, 충전소 목록 조회 요청
function requestStations(
  target: Target,
  position: Coords,
  signal: AbortSignal,
) {
  return requestJson<StationsResult>(
    STATIONS_PATHS[target],
    getCoordsParams(position),
    signal,
  );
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
