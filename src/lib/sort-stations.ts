// src/lib/sort-stations.ts

import type { Station, Target } from '@/components/near-fuel/stations';

// 주유소는 최저가순, 같은 가격은 가까운 순, 충전소는 가까운 순
export function sortStations(target: Target, stations: Station[]) {
  return [...stations].sort(
    (a, b) =>
      (target === 'gas' ? a.value - b.value : 0) || a.distance - b.distance,
  );
}
