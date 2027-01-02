// src/components/near-fuel/NearFuel.tsx

'use client';

import { useQuery } from '@tanstack/react-query';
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
import styles from './NearFuel.module.scss';
import { stationsQuery, type Station, type Target } from './stations';

type Radius = ComponentProps<typeof PageTitle>['radius'];

interface TargetInfo {
  // 장소 이름
  name: string;
  // 필터 이름
  filterName: string;
  filters: FilterChipItem[];
  // 기본 마커 아이콘, icon 폴더 파일명
  defaultIcon: string;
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
  // 탭별 새로고침 진행 여부
  refreshing: Record<Target, boolean>;
}

// 기준 위치, 내 위치 좌표
const CENTER = { lat: 37.4852, lng: 126.9014 };
const ADDRESS = '서울 구로구 구로동';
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
  refreshing: { gas: false, ev: false },
};
// 주유소, 충전소별 문구, 필터, 기본 마커 아이콘
const TARGETS: Record<Target, TargetInfo> = Object.freeze({
  gas: {
    name: '주유소',
    filterName: '브랜드',
    filters: BRANDS,
    defaultIcon: 'gas-station-line',
  },
  ev: {
    name: '충전소',
    filterName: '충전 타입',
    filters: EV_TYPES,
    defaultIcon: 'ev-multi-line',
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
function getResults(
  stations: Station[],
  { radius, selectedFilters }: NearFuelState,
) {
  return stations.filter(
    ({ filterValues, distance }) =>
      distance <= Number(radius) &&
      (selectedFilters.length === 0 ||
        filterValues.some((value) => selectedFilters.includes(value))),
  );
}

// 결과에서 빠진 항목 선택 해제
function clearExcludedSelection(draft: NearFuelState, stations: Station[]) {
  const isIncluded = getResults(stations, draft).some(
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
  const { target, radius, selectedFilters, refreshing } = state;
  const { data, isFetching, refetch } = useQuery(stationsQuery(target));
  // 처음 조회, 새로고침 진행 여부
  const isLoading = !data || (refreshing[target] && isFetching);
  const { name, filters } = TARGETS[target];
  const radiusLabel = `${radius}km`;
  const stations = data?.stations ?? [];
  const results = getResults(stations, state);
  // 결과에 있는 선택한 항목 id
  const selectedId = results.find(({ id }) => id === state.selectedId)?.id;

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
      clearExcludedSelection(draft, stations);
    });
    mapRef.current?.moveToCenter(MAP_LEVELS[nextRadius]);
  };

  const handleFilterChange = (value: string[]) => {
    updateState((draft) => {
      draft.selectedFilters = value;
      clearExcludedSelection(draft, stations);
    });
  };

  // 카드, 마커 선택과 선택 해제
  const handleSelect = (id: string) => {
    updateState((draft) => {
      draft.selectedId = draft.selectedId === id ? undefined : id;
    });
  };

  // 선택한 탭의 목록 새로고침
  const handleRefresh = async () => {
    const setRefreshing = (isRefreshing: boolean) => {
      updateState((draft) => {
        draft.refreshing[target] = isRefreshing;
      });
    };

    setRefreshing(true);
    // 진행 중인 요청 재사용
    await refetch({ cancelRefetch: false });
    setRefreshing(false);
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
        fetchedAt={data && new Date(data.fetchedAt)}
        filters={filters}
        selectedFilters={selectedFilters}
        onFilterChange={handleFilterChange}
        stations={results.map(getCard)}
        selectedId={selectedId}
        onSelect={handleSelect}
        loading={isLoading}
        empty={
          <Empty
            icon={EMPTY_ICON}
            title={getEmptyTitle(target, radiusLabel, selectedFilters)}
            highlight={radiusLabel}
          />
        }
        onRefresh={handleRefresh}
        onLocate={() => mapRef.current?.moveToCenter()}
        onHeightChange={(height, dragging) => setPanel({ height, dragging })}
      />
      <div className={styles['map-area']}>
        <Map
          {...MAP_LEVELS[radius]}
          ref={mapRef}
          center={CENTER}
          markers={
            isLoading
              ? []
              : results.map((station) => getMarker(target, station))
          }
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
