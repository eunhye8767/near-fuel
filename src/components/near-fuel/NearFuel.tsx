// src/components/near-fuel/NearFuel.tsx

'use client';

import { useRef, useState, type ComponentProps } from 'react';
import { useImmer } from 'use-immer';
import CapsuleButton from '@/components/button/CapsuleButton';
import Empty from '@/components/empty/Empty';
import type { FilterChipItem } from '@/components/filter-chip/FilterChip';
import ListPanel, {
  type ListPanelHandle,
} from '@/components/list-panel/ListPanel';
import Map, {
  type MapHandle,
  type MapItem,
  type MapLevel,
} from '@/components/map/Map';
import PageTitle from '@/components/page-title/PageTitle';
import { BRANDS } from '@/constants/brand';
import { EV_TYPES } from '@/constants/ev-type';
import { LIST_PANEL_WIDTH } from '@/constants/list-panel';
import mockEvStations from '@/data/mock-ev-stations.json';
import mockStations from '@/data/mock-stations.json';
import styles from './NearFuel.module.scss';

type Target = ComponentProps<typeof ListPanel>['target'];
type Radius = ComponentProps<typeof PageTitle>['radius'];

interface Station {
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

interface TargetInfo {
  // 장소 이름
  name: string;
  // 필터 이름
  filterName: string;
  filters: FilterChipItem[];
  // 기본 마커 아이콘, icon 폴더 파일명
  defaultIcon: string;
  // 정렬한 전체 목록
  stations: Station[];
}

interface NearFuelState {
  // 선택한 탭, gas 주유소, ev 충전소
  target: Target;
  // km 단위
  radius: Radius;
  // 선택한 브랜드, 충전 타입 value 목록
  selectedFilters: string[];
  // 선택한 주유소, 충전소 id
  selectedId?: string;
}

// 기준 위치, 내 위치 좌표
const CENTER = { lat: 37.4852, lng: 126.9014 };
const ADDRESS = '서울 구로구 구로동';
const FETCHED_AT = new Date('2026-12-25T09:05:00+09:00');
const DIRECTIONS_URL = 'https://map.kakao.com/link/to';
const EMPTY_ICON = 'location-radius';
// 반경별 지도 확대 레벨
const MAP_LEVELS: Record<Radius, MapLevel> = Object.freeze({
  '1': { level: 6, pcLevel: 5 },
  '2': { level: 7, pcLevel: 6 },
  '3': { level: 7, pcLevel: 6 },
});
const INITIAL_STATE: NearFuelState = {
  target: 'gas',
  radius: '3',
  selectedFilters: [],
  selectedId: undefined,
};
// 주유소, 충전소별 문구, 필터, 목록
const TARGETS: Record<Target, TargetInfo> = Object.freeze({
  gas: {
    name: '주유소',
    filterName: '브랜드',
    filters: BRANDS,
    defaultIcon: 'gas-station-line',
    // 최저가순, 같은 가격은 가까운 순
    stations: mockStations
      .map(({ brand, price, ...station }) => ({
        ...station,
        value: price,
        filterValues: [brand],
      }))
      .sort((a, b) => a.value - b.value || a.distance - b.distance),
  },
  ev: {
    name: '충전소',
    filterName: '충전 타입',
    filters: EV_TYPES,
    defaultIcon: 'ev-multi-line',
    // 가까운 순
    stations: mockEvStations
      .map(({ types, power, ...station }) => ({
        ...station,
        value: power,
        filterValues: types,
      }))
      .sort((a, b) => a.distance - b.distance),
  },
});

// 브랜드, 충전 타입별 마커 아이콘, 충전 타입 2개 이상은 기본 아이콘
function getMarkerIcon(target: Target, filterValues: string[]) {
  const { filters, defaultIcon } = TARGETS[target];
  const filter =
    filterValues.length === 1
      ? filters.find(({ value }) => value === filterValues[0])
      : undefined;

  return filter?.logo
    ? { logo: filter.logo }
    : { icon: filter?.icon ?? defaultIcon };
}

// 목록 카드 항목
function getCard({ id, name, value, distance, address, lat, lng }: Station) {
  return {
    id,
    name,
    distance,
    address,
    value,
    href: `${DIRECTIONS_URL}/${encodeURIComponent(name)},${lat},${lng}`,
  };
}

// 지도 마커 항목
function getMarker(
  target: Target,
  { id, name, value, filterValues, lat, lng }: Station,
): MapItem {
  return {
    ...getMarkerIcon(target, filterValues),
    id,
    target,
    name,
    value,
    lat,
    lng,
  };
}

// 반경, 필터 조건에 맞는 주유소, 충전소
function getResults({ target, radius, selectedFilters }: NearFuelState) {
  return TARGETS[target].stations.filter(
    ({ filterValues, distance }) =>
      distance <= Number(radius) &&
      (selectedFilters.length === 0 ||
        filterValues.some((value) => selectedFilters.includes(value))),
  );
}

// 결과에서 빠진 항목 선택 해제
function clearExcludedSelection(draft: NearFuelState) {
  const isIncluded = getResults(draft).some(
    ({ id }) => id === draft.selectedId,
  );

  if (!isIncluded) draft.selectedId = undefined;
}

// 선택한 필터 수별 빈 화면 제목
function getEmptyTitle(
  target: Target,
  radiusLabel: string,
  selectedFilters: string[],
) {
  const { name, filterName, filters } = TARGETS[target];
  const filter = filters.find(({ value }) => value === selectedFilters[0]);
  const subject =
    selectedFilters.length > 1
      ? `선택한 ${filterName}의 ${name}`
      : [filter?.label, name].filter(Boolean).join(' ');

  return `현재 ${radiusLabel} 안에\n${subject}가 없습니다.`;
}

export default function NearFuel() {
  const listPanelRef = useRef<ListPanelHandle>(null);
  const mapRef = useRef<MapHandle>(null);
  const addressRef = useRef<HTMLDivElement>(null);
  const [state, updateState] = useImmer(INITIAL_STATE);
  // 바텀 시트 상태
  const [panel, setPanel] = useState({ height: 0, dragging: false });
  const { target, radius, selectedFilters, selectedId } = state;
  const { name, filters } = TARGETS[target];
  const radiusLabel = `${radius}km`;
  const results = getResults(state);

  const handleTargetChange = (value: Target) => {
    updateState((draft) => {
      draft.target = value;
      draft.selectedFilters = [];
      draft.selectedId = undefined;
    });
  };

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

  // 마커를 가리는 지도 위 버튼 요소 목록
  const getCovers = () => [
    addressRef.current,
    ...(listPanelRef.current?.getCovers() ?? []),
  ];

  return (
    <main className={styles.nearfuel}>
      <h1 className="sr-only">내 주변 {name}</h1>
      <ListPanel
        ref={listPanelRef}
        title={
          <PageTitle
            area="my"
            target={target}
            radius={radius}
            onRadiusChange={handleRadiusChange}
          />
        }
        target={target}
        onTargetChange={handleTargetChange}
        fetchedAt={FETCHED_AT}
        filters={filters}
        selectedFilters={selectedFilters}
        onFilterChange={handleFilterChange}
        stations={results.map(getCard)}
        selectedId={selectedId}
        onSelect={handleSelect}
        empty={
          <Empty
            icon={EMPTY_ICON}
            title={getEmptyTitle(target, radiusLabel, selectedFilters)}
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
          markers={results.map((station) => getMarker(target, station))}
          selectedId={selectedId}
          onSelect={handleSelect}
          myLocation={CENTER}
          panelHeight={panel.height}
          panelDragging={panel.dragging}
          panelWidth={LIST_PANEL_WIDTH}
          getCovers={getCovers}
        />
        <div ref={addressRef} className={styles.address}>
          <CapsuleButton variant="address">{ADDRESS}</CapsuleButton>
        </div>
      </div>
    </main>
  );
}
