// src/components/near-fuel/NearFuel.tsx

'use client';

import { useQuery } from '@tanstack/react-query';
import { useRef, useState, type ComponentProps } from 'react';
import { useImmer } from 'use-immer';
import Alert from '@/components/alert/Alert';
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
import {
  useGeolocation,
  type Coords,
  type LocationStatus,
} from '@/hooks/useGeolocation';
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
  // 기준 위치, 목록 조회와 지도 가운데 좌표
  center?: Coords;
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

// 기준 위치 지정 전 지도 가운데 좌표, 서울시청
const DEFAULT_CENTER: Coords = Object.freeze({ lat: 37.5665, lng: 126.978 });
// 위치 조회 상태별 주소 버튼 글자
const ADDRESS_LABELS: Record<LocationStatus, string> = Object.freeze({
  loading: '위치 확인 중',
  success: '현재 위치',
  denied: '위치를 설정해 주세요',
  failed: '위치를 설정해 주세요',
});
// 주소 버튼 동작 이름
const ADDRESS_ACTION = '위치 검색';
const DIRECTIONS_URL = 'https://map.kakao.com/link';
// 길찾기 출발지 이름
const ORIGIN_NAME = '내 위치';
const EMPTY_ICON = 'location-radius';
// 반경별 지도 확대 레벨
const MAP_LEVELS: Record<Radius, MapLevel> = Object.freeze({
  '1': { level: 6, pcLevel: 5 },
  '2': { level: 7, pcLevel: 6 },
  '3': { level: 7, pcLevel: 6 },
});
// 위치 없음 화면
const NO_LOCATION: ComponentProps<typeof Empty> = Object.freeze({
  title: '현재 위치를 확인할 수 없습니다.',
  message: '위치 권한을 허용하거나\n주소를 검색해 주세요.',
  button: {
    label: '주소 검색',
    icon: 'search-status',
    motion: true,
    onClick: () => {},
  },
});
// 위치 권한 안내 팝업 문구
const LOCATION_ALERT = Object.freeze({
  title: '위치 권한이 꺼져 있습니다.',
  description:
    '브라우저 설정에서 위치 권한을 허용하거나\n주소를 검색해 위치를 정해 주세요.',
  confirmLabel: '주소 검색',
});
const INITIAL_STATE: NearFuelState = {
  center: undefined,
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

// 길찾기 주소의 장소 형식
function getPlace(name: string, { lat, lng }: Coords) {
  return `${encodeURIComponent(name)},${lat},${lng}`;
}

// 길찾기 주소, 내 위치가 있으면 출발지 포함
function getDirectionsUrl(station: Station, location?: Coords) {
  const destination = `to/${getPlace(station.name, station)}`;

  return location
    ? `${DIRECTIONS_URL}/from/${getPlace(ORIGIN_NAME, location)}/${destination}`
    : `${DIRECTIONS_URL}/${destination}`;
}

// 목록 카드 항목
function getCard(station: Station, location?: Coords) {
  const { id, name, value, distance, address } = station;

  return {
    id,
    name,
    distance,
    address,
    value,
    href: getDirectionsUrl(station, location),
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
  // 위치 권한 안내 팝업 열림 여부
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const { location, status, retry } = useGeolocation(() =>
    setIsAlertOpen(true),
  );
  const { center, target, radius, selectedFilters, refreshing } = state;
  const { data, isFetching, refetch } = useQuery(stationsQuery(target, center));
  // 권한 차단, 조회 실패 여부
  const isLocationFailed = status === 'denied' || status === 'failed';
  // 위치 조회, 목록 처음 조회, 새로고침 진행 여부
  const isLoading =
    !isLocationFailed && (!data || (refreshing[target] && isFetching));
  const { name, filters } = TARGETS[target];
  const radiusLabel = `${radius}km`;
  const addressLabel = ADDRESS_LABELS[status];
  const stations = data?.stations ?? [];
  const results = getResults(stations, state);
  // 결과에 있는 선택한 항목 id
  const selectedId = results.find(({ id }) => id === state.selectedId)?.id;

  const setCenter = ({ lat, lng }: Coords) => {
    updateState((draft) => {
      draft.center = { lat, lng };
      draft.selectedId = undefined;
    });
  };

  // 처음 조회한 내 위치를 기준 위치로 지정
  if (location && !center) setCenter(location);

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

    // 내 위치가 없으면 확대 레벨만 변경
    if (location) mapRef.current?.moveToCenter(MAP_LEVELS[nextRadius]);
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

  // 기준 위치를 최신 내 위치로 변경, 같은 값이면 지도만 이동
  const handleLocate = () => {
    if (!location) {
      retry();
      return;
    }

    if (center?.lat === location.lat && center.lng === location.lng) {
      mapRef.current?.moveToCenter();
      return;
    }

    setCenter(location);
  };

  // 선택한 탭의 목록 새로고침, 내 위치가 없으면 위치 다시 조회
  const handleRefresh = async () => {
    if (!location) {
      retry();
      return;
    }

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
        stations={results.map((station) => getCard(station, location))}
        selectedId={selectedId}
        onSelect={handleSelect}
        loading={isLoading}
        empty={
          isLocationFailed ? (
            <Empty {...NO_LOCATION} />
          ) : (
            <Empty
              icon={EMPTY_ICON}
              title={getEmptyTitle(target, radiusLabel, selectedFilters)}
              highlight={radiusLabel}
            />
          )
        }
        onRefresh={handleRefresh}
        onLocate={handleLocate}
        onHeightChange={(height, dragging) => setPanel({ height, dragging })}
      />
      <div className={styles['map-area']}>
        <Map
          {...MAP_LEVELS[radius]}
          ref={mapRef}
          center={center ?? DEFAULT_CENTER}
          markers={
            isLoading
              ? []
              : results.map((station) => getMarker(target, station))
          }
          selectedId={selectedId}
          onSelect={handleSelect}
          myLocation={location}
          panelHeight={panel.height}
          panelDragging={panel.dragging}
          panelWidth={LIST_PANEL_WIDTH}
          getCovers={getCovers}
        />
        <div ref={addressRef} className={styles.address}>
          <CapsuleButton
            variant="address"
            aria-label={`${addressLabel}, ${ADDRESS_ACTION}`}
          >
            {addressLabel}
          </CapsuleButton>
        </div>
      </div>
      <Alert
        {...LOCATION_ALERT}
        open={isAlertOpen}
        onClose={() => setIsAlertOpen(false)}
        onConfirm={() => setIsAlertOpen(false)}
      />
    </main>
  );
}
