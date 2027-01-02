// src/components/near-fuel/NearFuel.tsx

'use client';

import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from 'react';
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
import Search from '@/components/search/Search';
import { BRANDS } from '@/constants/brand';
import { EV_TYPES } from '@/constants/ev-type';
import { LIST_PANEL_WIDTH } from '@/constants/list-panel';
import { useGeolocation, type Coords } from '@/hooks/useGeolocation';
import { useRefreshLock } from '@/hooks/useRefreshLock';
import { roundCoords } from '@/lib/coords';
import { getDistance } from '@/lib/distance';
import { sortStations } from '@/lib/sort-stations';
import styles from './NearFuel.module.scss';
import { addressQuery, placesQuery, type PlaceSearch } from './places';
import { stationsQuery, type Station, type Target } from './stations';

type Area = ComponentProps<typeof PageTitle>['area'];
type Radius = ComponentProps<typeof PageTitle>['radius'];
// location 위치 권한 안내, refresh 새로고침 실패 안내, search 주소 검색
type Popup = 'location' | 'refresh' | 'search';
// 카드에 표시할 거리를 반영한 주유소, 충전소
type ResultStation = Omit<Station, 'distance'> & Partial<Station>;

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
  // my 내 위치 기준, this 검색하거나 지도에서 고른 위치 기준
  area: Area;
  // 선택한 검색 결과 이름
  placeName?: string;
  // 거리 계산용 내 위치
  origin?: Coords;
  // 마지막 검색어와 검색 시점의 내 위치
  search?: PlaceSearch;
  // 내 위치 조회 전 현재 위치로 이동 요청 여부
  locating: boolean;
  // 지도 이동 후 다시 찾기 버튼 표시 여부
  isMoved: boolean;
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
  // 열린 팝업
  popup?: Popup;
}

// 기준 위치 지정 전 지도 가운데 좌표, 서울시청
const DEFAULT_CENTER: Coords = Object.freeze({ lat: 37.5665, lng: 126.978 });
// 위치 조회, 주소 변환 중 주소 버튼 글자
const ADDRESS_PENDING = '위치 확인 중';
// 기준 위치가 없는 주소 버튼 글자
const ADDRESS_NONE = '위치를 설정해 주세요';
// 기준 위치의 주소와 검색 결과 이름이 없는 주소 버튼 글자
const ADDRESS_FALLBACKS: Record<Area, string> = Object.freeze({
  my: '현재 위치',
  this: '선택한 위치',
});
// 주소 버튼 동작 이름
const ADDRESS_ACTION = '위치 검색';
// 지도 이동 후 다시 찾기 버튼 글자
const MOVED_LABEL = '이 위치에서 다시 찾기';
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
// 위치 없음 화면 문구
const NO_LOCATION = Object.freeze({
  title: '현재 위치를 확인할 수 없습니다.',
  message: '위치 권한을 허용하거나\n주소를 검색해 주세요.',
});
// 위치 없음 화면의 주소 검색 버튼
const SEARCH_BUTTON = Object.freeze({
  label: '주소 검색',
  icon: 'search-status',
  motion: true,
});
// 목록 조회 실패 화면 안내 문구
const LOAD_ERROR_MESSAGE = '잠시 후 다시 시도해 주세요.';
// 목록 조회 실패 화면의 다시 시도 버튼
const RETRY_BUTTON = Object.freeze({
  label: '다시 시도',
  icon: 'refresh-line',
});
// 위치 권한 안내 팝업 문구
const LOCATION_ALERT = Object.freeze({
  title: '위치 권한이 꺼져 있습니다.',
  description:
    '브라우저 설정에서 위치 권한을 허용하거나\n주소를 검색해 위치를 정해 주세요.',
  confirmLabel: '주소 검색',
});
// 새로고침 실패 안내 팝업 문구
const REFRESH_ALERT = Object.freeze({
  title: '새 정보를 불러오지 못했습니다.',
  description: '이전 목록을 표시합니다.\n잠시 후 다시 시도해 주세요.',
  confirmLabel: '다시 시도',
});
const INITIAL_STATE: NearFuelState = {
  center: undefined,
  area: 'my',
  placeName: undefined,
  origin: undefined,
  search: undefined,
  locating: false,
  isMoved: false,
  target: 'gas',
  radius: '3',
  selectedFilters: [],
  selectedId: undefined,
  refreshing: { gas: false, ev: false },
  popup: undefined,
};
// 기준 위치별 페이지 제목 앞 글자
const AREA_NAMES: Record<Area, string> = Object.freeze({
  my: '내 주변',
  this: '이 주변',
});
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
function getDirectionsUrl(station: ResultStation, location?: Coords) {
  const destination = `to/${getPlace(station.name, station)}`;

  return location
    ? `${DIRECTIONS_URL}/from/${getPlace(ORIGIN_NAME, location)}/${destination}`
    : `${DIRECTIONS_URL}/${destination}`;
}

// 목록 카드 항목
function getCard(station: ResultStation, location?: Coords) {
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
  { id, name, value, filterValues, lat, lng }: ResultStation,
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

// 카드에 표시할 거리 반영, 내 위치 기준이 아니면 내 위치부터의 거리
function applyDistance(
  stations: Station[],
  { target, area, origin }: NearFuelState,
): ResultStation[] {
  if (area === 'my') return stations;

  if (!origin) {
    return stations.map((station) => ({ ...station, distance: undefined }));
  }

  return sortStations(
    target,
    stations.map((station) => ({
      ...station,
      distance: getDistance(origin, station),
    })),
  );
}

// 좌표 일치 여부
function isSameCoords(a?: Coords, b?: Coords) {
  return a?.lat === b?.lat && a?.lng === b?.lng;
}

// 기준 위치와 조회 좌표 일치 여부
function isSamePosition(coords: Coords, center?: Coords) {
  return isSameCoords(roundCoords(coords), center && roundCoords(center));
}

// 기준 위치와 함께 바뀌는 상태 변경
function changeCenter(
  draft: NearFuelState,
  { lat, lng }: Coords,
  area: Area,
  location?: Coords,
  placeName?: string,
) {
  const center = { lat, lng };

  // 같은 좌표면 선택한 항목 유지
  if (!isSameCoords(draft.center, center)) draft.selectedId = undefined;

  draft.center = center;
  draft.area = area;
  draft.placeName = placeName;
  draft.origin = location && { lat: location.lat, lng: location.lng };
  draft.locating = false;
  draft.isMoved = false;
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
  // 표시 중인 주소 버튼 또는 다시 찾기 버튼
  const addressButtonRef = useRef<HTMLElement>(null);
  // 주소 버튼과 다시 찾기 버튼 중 포커스가 있던 버튼
  const focusedButtonRef = useRef<HTMLElement>(null);
  // 검색 팝업을 열 때 포커스된 요소
  const searchOpenerRef = useRef<Element | null>(null);
  const queryClient = useQueryClient();
  const [state, updateState] = useImmer(INITIAL_STATE);
  // 바텀 시트 상태
  const [panel, setPanel] = useState({ height: 0, dragging: false });
  // PC 패널 닫힘 여부
  const [isPanelClosed, setIsPanelClosed] = useState(false);
  const { location, status, retry } = useGeolocation((errorStatus) => {
    updateState((draft) => {
      draft.locating = false;

      // 다른 팝업과 중복 열림 방지
      if (errorStatus === 'denied') draft.popup ??= 'location';
    });
  });
  const { center, area, placeName, origin, search, locating, isMoved } = state;
  const { target, radius, selectedFilters, refreshing, popup } = state;
  const isSearchOpen = popup === 'search';
  // isLoadingError 표시할 목록이 없는 조회 실패 여부
  const { data, isFetching, isLoadingError, refetch } = useQuery(
    stationsQuery(target, center),
  );
  // 선택한 탭의 새로고침 제한 종료 시각 ms
  const refreshLockedUntil = useRefreshLock(data?.fetchedAt);
  const { data: addressData, isPending: isAddressPending } = useQuery(
    addressQuery(center),
  );
  const placesResult = useInfiniteQuery(placesQuery(search));
  const places = placesResult.data ?? [];
  // 기준 위치 없이 권한 차단, 조회 실패 여부
  const isLocationFailed =
    !center && (status === 'denied' || status === 'failed');
  // 위치 조회, 목록 처음 조회, 새로고침 진행 여부
  const isLoading =
    !isLocationFailed &&
    !isLoadingError &&
    (!data || (refreshing[target] && isFetching));
  const { name, filters } = TARGETS[target];
  const radiusLabel = `${radius}km`;
  // 주소 대신 표시할 위치 상태 글자
  const addressStatus = isLocationFailed
    ? ADDRESS_NONE
    : isAddressPending && ADDRESS_PENDING;
  const stations = data?.stations ?? [];
  const results = applyDistance(getResults(stations, state), state);
  // 결과에 있는 선택한 항목 id
  const selectedId = results.find(({ id }) => id === state.selectedId)?.id;

  // 처음 조회한 내 위치, 현재 위치로 이동 요청 뒤 조회한 내 위치 반영
  if (location && (!origin || locating)) {
    updateState((draft) => {
      if (!draft.center || draft.locating) {
        changeCenter(draft, location, 'my', location);
      } else {
        draft.origin = { lat: location.lat, lng: location.lng };
      }
    });
  }

  // 검색 팝업을 연 버튼이 없으면 표시 중인 버튼으로 포커스 이동
  useEffect(() => {
    const opener = searchOpenerRef.current;

    if (isSearchOpen || !opener) return;

    searchOpenerRef.current = null;

    if (!opener.isConnected || opener.closest('[inert]')) {
      addressButtonRef.current?.focus({ preventScroll: true });
    }
  }, [isSearchOpen]);

  // 표시 중인 버튼 연결, 바뀌기 전 버튼에 포커스가 있었으면 새 버튼으로 포커스 이동
  const connectAddressButton = (element: HTMLElement | null) => {
    const focused = focusedButtonRef.current;

    addressButtonRef.current = element;

    if (focused && focused !== element) element?.focus({ preventScroll: true });

    return () => {
      focusedButtonRef.current =
        document.activeElement === element ? element : null;
    };
  };

  // 기준 위치 변경, 같은 좌표면 지도만 이동
  const moveCenter = (coords: Coords, nextArea: Area, name?: string) => {
    updateState((draft) =>
      changeCenter(draft, coords, nextArea, location, name),
    );

    if (isSameCoords(center, coords)) mapRef.current?.moveToCenter();
  };

  // 사용자가 이동한 지도 가운데와 기준 위치 비교
  const handleMapMove = (coords: Coords) => {
    updateState((draft) => {
      draft.isMoved = !isSamePosition(coords, draft.center);
    });
  };

  // 기준 위치를 지도 가운데로 변경, 조회 좌표가 같으면 버튼만 숨김
  const handleMovedSearch = () => {
    const coords = mapRef.current?.getCenter();

    if (!coords) return;

    if (!isSamePosition(coords, center)) {
      moveCenter(coords, 'this');
      return;
    }

    updateState((draft) => {
      draft.isMoved = false;
    });
  };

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
      if (draft.center) draft.isMoved = false;
      clearExcludedSelection(draft, stations);
    });

    // 기준 위치가 없으면 확대 레벨만 변경
    if (center) mapRef.current?.moveToCenter(MAP_LEVELS[nextRadius]);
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

  // 기준 위치를 최신 내 위치로 변경, 내 위치가 없으면 위치 다시 조회
  const handleLocate = () => {
    if (location) {
      moveCenter(location, 'my');
      return;
    }

    updateState((draft) => {
      draft.locating = true;
    });
    retry();
  };

  const openSearch = () => {
    searchOpenerRef.current = document.activeElement;
    updateState((draft) => {
      draft.popup = 'search';
    });
  };

  const closePopup = () => {
    updateState((draft) => {
      draft.popup = undefined;
    });
  };

  const handleSearch = (keyword: string) => {
    const nextSearch = { keyword, location };
    const { queryKey } = placesQuery(nextSearch);

    updateState((draft) => {
      draft.search = nextSearch;
    });

    // 실패한 검색 다시 요청
    if (queryClient.getQueryState(queryKey)?.status === 'error') {
      queryClient.refetchQueries({ queryKey, exact: true });
    }
  };

  const handleMore = () => {
    if (!placesResult.isFetching) placesResult.fetchNextPage();
  };

  const handlePlaceSelect = (id: string) => {
    const place = places.find((item) => item.id === id);

    if (place) moveCenter(place, 'this', place.name);
  };

  // 선택한 탭의 목록 새로고침, 기준 위치가 없으면 위치 다시 조회
  const handleRefresh = async () => {
    if (!center) {
      retry();
      return;
    }

    updateState((draft) => {
      draft.refreshing[target] = true;
    });

    // 진행 중인 요청 재사용
    const { isRefetchError } = await refetch({ cancelRefetch: false });

    updateState((draft) => {
      const isCurrent =
        draft.target === target && isSameCoords(draft.center, center);

      draft.refreshing[target] = false;

      // 이전 목록이 있는 새로고침 실패 안내, 다른 팝업과 중복 열림 방지
      if (isRefetchError && isCurrent) draft.popup ??= 'refresh';
    });
  };

  // 사라질 다시 시도 버튼의 포커스를 선택한 탭으로 이동 후 새로고침
  const handleLoadRetry = (event: MouseEvent<HTMLButtonElement>) => {
    if (document.activeElement === event.currentTarget) {
      listPanelRef.current?.focusTab();
    }

    handleRefresh();
  };

  // 안내 팝업을 닫고 새로고침 실행
  const handleRefreshRetry = () => {
    closePopup();
    handleRefresh();
  };

  // 목록 대신 표시할 위치 없음, 조회 실패, 결과 없음 화면
  const renderEmpty = () => {
    if (isLocationFailed) {
      return (
        <Empty
          {...NO_LOCATION}
          button={{ ...SEARCH_BUTTON, onClick: openSearch }}
        />
      );
    }

    if (isLoadingError) {
      return (
        <Empty
          type="error"
          title={`${name} 정보를 불러오지 못했습니다.`}
          message={LOAD_ERROR_MESSAGE}
          button={{ ...RETRY_BUTTON, onClick: handleLoadRetry }}
        />
      );
    }

    return (
      <Empty
        icon={EMPTY_ICON}
        title={getEmptyTitle(target, radiusLabel, selectedFilters)}
        highlight={radiusLabel}
      />
    );
  };

  // 마커를 가리는 지도 위 버튼 요소 목록
  const getCovers = () => [
    addressRef.current,
    ...(listPanelRef.current?.getCovers() ?? []),
  ];

  return (
    <main
      className={[styles.nearfuel, isPanelClosed && styles['is-panel-closed']]
        .filter(Boolean)
        .join(' ')}
    >
      <h1 className="sr-only">
        {AREA_NAMES[area]} {name}
      </h1>
      <ListPanel
        ref={listPanelRef}
        title={
          <PageTitle
            area={area}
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
        empty={renderEmpty()}
        onRefresh={handleRefresh}
        refreshLockedUntil={refreshLockedUntil}
        onLocate={handleLocate}
        onHeightChange={(height, dragging) => setPanel({ height, dragging })}
        onClosedChange={setIsPanelClosed}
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
          panelWidth={isPanelClosed ? 0 : LIST_PANEL_WIDTH}
          moved={isMoved}
          getCovers={getCovers}
          onMove={handleMapMove}
        />
        <div ref={addressRef} className={styles.address}>
          {isMoved ? (
            <CapsuleButton
              key="refresh"
              variant="refresh"
              ref={connectAddressButton}
              onClick={handleMovedSearch}
            >
              {MOVED_LABEL}
            </CapsuleButton>
          ) : (
            <CapsuleButton
              key="address"
              variant="address"
              ref={connectAddressButton}
              aria-label={
                addressStatus
                  ? `${addressStatus}, ${ADDRESS_ACTION}`
                  : undefined
              }
              onClick={openSearch}
            >
              {addressStatus ||
                addressData?.address ||
                placeName ||
                ADDRESS_FALLBACKS[area]}
            </CapsuleButton>
          )}
        </div>
      </div>
      <Alert
        {...LOCATION_ALERT}
        open={popup === 'location'}
        onClose={closePopup}
        onConfirm={openSearch}
      />
      <Alert
        {...REFRESH_ALERT}
        open={popup === 'refresh'}
        onClose={closePopup}
        onConfirm={handleRefreshRetry}
      />
      <Search
        open={isSearchOpen}
        onClose={closePopup}
        keyword={search?.keyword}
        results={places}
        loading={search !== undefined && placesResult.isPending}
        hasMore={placesResult.hasNextPage}
        loadingMore={placesResult.isFetchingNextPage}
        error={placesResult.isError}
        onSearch={handleSearch}
        onMore={handleMore}
        onLocate={handleLocate}
        onSelect={handlePlaceSelect}
      />
    </main>
  );
}
