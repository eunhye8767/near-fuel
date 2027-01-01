// src/components/near-fuel/NearFuel.tsx

'use client';

import { useRef, useState, type ComponentProps } from 'react';
import { useImmer } from 'use-immer';
import CapsuleButton from '@/components/button/CapsuleButton';
import Empty from '@/components/empty/Empty';
import ListPanel from '@/components/list-panel/ListPanel';
import Map, {
  type MapHandle,
  type MapItem,
  type MapLevel,
} from '@/components/map/Map';
import PageTitle from '@/components/page-title/PageTitle';
import { BRANDS } from '@/constants/brand';
import { LIST_PANEL_WIDTH } from '@/constants/list-panel';
import mockStations from '@/data/mock-stations.json';
import styles from './NearFuel.module.scss';

type Radius = ComponentProps<typeof PageTitle>['radius'];
type Station = (typeof mockStations)[number];

interface NearFuelState {
  // km 단위
  radius: Radius;
  // 선택한 브랜드 value 목록
  selectedFilters: string[];
  // 선택한 주유소 id
  selectedId?: string;
}

const TARGET = 'gas';
// 기준 위치, 내 위치 좌표
const CENTER = { lat: 37.4852, lng: 126.9014 };
const ADDRESS = '서울 구로구 구로동';
const FETCHED_AT = new Date('2026-12-25T09:05:00+09:00');
const DIRECTIONS_URL = 'https://map.kakao.com/link/to';
const DEFAULT_ICON = 'gas-station-line';
const EMPTY_ICON = 'location-radius';
// 반경별 지도 확대 레벨
const MAP_LEVELS: Record<Radius, MapLevel> = Object.freeze({
  '1': { level: 6, pcLevel: 5 },
  '2': { level: 7, pcLevel: 6 },
  '3': { level: 7, pcLevel: 6 },
});
const INITIAL_STATE: NearFuelState = {
  radius: '3',
  selectedFilters: [],
  selectedId: undefined,
};
// 최저가순, 같은 가격은 가까운 순
const STATIONS = [...mockStations].sort(
  (a, b) => a.price - b.price || a.distance - b.distance,
);

// 상표별 마커 아이콘
function getBrandIcon(value: string) {
  const brand = BRANDS.find((item) => item.value === value);

  return brand?.logo
    ? { logo: brand.logo }
    : { icon: brand?.icon ?? DEFAULT_ICON };
}

// 목록 카드 항목
function getCard({ id, name, distance, address, price, lat, lng }: Station) {
  return {
    id,
    name,
    distance,
    address,
    value: price,
    href: `${DIRECTIONS_URL}/${encodeURIComponent(name)},${lat},${lng}`,
  };
}

// 지도 마커 항목
function getMarker({ id, name, brand, price, lat, lng }: Station): MapItem {
  return {
    ...getBrandIcon(brand),
    id,
    target: TARGET,
    name,
    value: price,
    lat,
    lng,
  };
}

// 반경, 브랜드 조건에 맞는 주유소
function getResults({ radius, selectedFilters }: NearFuelState) {
  return STATIONS.filter(
    ({ brand, distance }) =>
      distance <= Number(radius) &&
      (selectedFilters.length === 0 || selectedFilters.includes(brand)),
  );
}

// 결과에서 빠진 주유소 선택 해제
function clearExcludedSelection(draft: NearFuelState) {
  const isIncluded = getResults(draft).some(
    ({ id }) => id === draft.selectedId,
  );

  if (!isIncluded) draft.selectedId = undefined;
}

// 선택한 브랜드 수별 빈 화면 제목
function getEmptyTitle(radiusLabel: string, selectedFilters: string[]) {
  const brand = BRANDS.find(({ value }) => value === selectedFilters[0]);
  const subject =
    selectedFilters.length > 1
      ? '선택한 브랜드의 주유소'
      : [brand?.label, '주유소'].filter(Boolean).join(' ');

  return `현재 ${radiusLabel} 안에\n${subject}가 없습니다.`;
}

export default function NearFuel() {
  const mapRef = useRef<MapHandle>(null);
  const [state, updateState] = useImmer(INITIAL_STATE);
  // 바텀 시트 상태
  const [panel, setPanel] = useState({ height: 0, dragging: false });
  const { radius, selectedFilters, selectedId } = state;
  const radiusLabel = `${radius}km`;
  const results = getResults(state);

  const handleRadiusChange = (value: string) => {
    const nextRadius = value as Radius;

    updateState((draft) => {
      draft.radius = nextRadius;
      clearExcludedSelection(draft);
    });
    mapRef.current?.moveToCenter(MAP_LEVELS[nextRadius]);
  };

  const handleFilterChange = (value: string[]) => {
    updateState((draft) => {
      draft.selectedFilters = value;
      clearExcludedSelection(draft);
    });
  };

  // 카드, 마커 선택과 선택 해제
  const handleSelect = (id: string) => {
    updateState((draft) => {
      draft.selectedId = draft.selectedId === id ? undefined : id;
    });
  };

  return (
    <main className={styles.nearfuel}>
      <h1 className="sr-only">내 주변 주유소</h1>
      <ListPanel
        title={
          <PageTitle
            area="my"
            target={TARGET}
            radius={radius}
            onRadiusChange={handleRadiusChange}
          />
        }
        target={TARGET}
        onTargetChange={() => {}}
        fetchedAt={FETCHED_AT}
        filters={BRANDS}
        selectedFilters={selectedFilters}
        onFilterChange={handleFilterChange}
        stations={results.map(getCard)}
        selectedId={selectedId}
        onSelect={handleSelect}
        empty={
          <Empty
            icon={EMPTY_ICON}
            title={getEmptyTitle(radiusLabel, selectedFilters)}
            highlight={radiusLabel}
          />
        }
        onRefresh={() => {}}
        onLocate={() => mapRef.current?.moveToCenter()}
        onHeightChange={(height, dragging) => setPanel({ height, dragging })}
      />
      <div className={styles['map-area']}>
        <Map
          {...MAP_LEVELS[radius]}
          ref={mapRef}
          center={CENTER}
          markers={results.map(getMarker)}
          selectedId={selectedId}
          onSelect={handleSelect}
          myLocation={CENTER}
          panelHeight={panel.height}
          panelDragging={panel.dragging}
          panelWidth={LIST_PANEL_WIDTH}
        />
        <div className={styles.address}>
          <CapsuleButton variant="address">{ADDRESS}</CapsuleButton>
        </div>
      </div>
    </main>
  );
}
