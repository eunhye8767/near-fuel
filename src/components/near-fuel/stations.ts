// src/components/near-fuel/stations.ts

import { environmentManager, queryOptions } from '@tanstack/react-query';
import type { StationItemBaseProps } from '@/components/station-item/StationItem';
import mockEvStations from '@/data/mock-ev-stations.json';
import mockStations from '@/data/mock-stations.json';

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
const HOUR = 60 * 60 * 1000;
// Mock 응답 지연 시간 ms
const MOCK_DELAY = 500;

// 주유소, 충전소별 Mock 목록
export const MOCK_STATIONS: Record<Target, Station[]> = Object.freeze({
  // 최저가순, 같은 가격은 가까운 순
  gas: mockStations
    .map(({ brand, price, ...station }) => ({
      ...station,
      value: price,
      filterValues: [brand],
    }))
    .sort((a, b) => a.value - b.value || a.distance - b.distance),
  // 가까운 순
  ev: mockEvStations
    .map(({ types, power, ...station }) => ({
      ...station,
      value: power,
      filterValues: types,
    }))
    .sort((a, b) => a.distance - b.distance),
});

// 주유소, 충전소 목록 Mock 조회 요청
async function requestStations(target: Target): Promise<StationsResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  return {
    fetchedAt: new Date().toISOString(),
    stations: MOCK_STATIONS[target],
  };
}

// 주유소, 충전소 목록 조회 옵션
export function stationsQuery(target: Target) {
  return queryOptions({
    queryKey: ['near-fuel', 'stations', target],
    queryFn: () => requestStations(target),
    staleTime: HOUR,
    // 서버 타이머 생성 방지
    gcTime: environmentManager.isServer() ? Infinity : HOUR,
    refetchInterval: HOUR,
  });
}
