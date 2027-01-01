// src/components/near-fuel/NearFuel.tsx

'use client';

import { useRef, useState, type ComponentProps } from 'react';
import CapsuleButton from '@/components/button/CapsuleButton';
import ListPanel from '@/components/list-panel/ListPanel';
import Map, { type MapHandle, type MapItem } from '@/components/map/Map';
import PageTitle from '@/components/page-title/PageTitle';
import { BRANDS } from '@/constants/brand';
import { LIST_PANEL_WIDTH } from '@/constants/list-panel';
import mockStations from '@/data/mock-stations.json';
import styles from './NearFuel.module.scss';

type Radius = ComponentProps<typeof PageTitle>['radius'];

const TARGET = 'gas';
// 기준 위치, 내 위치 좌표
const CENTER = { lat: 37.4852, lng: 126.9014 };
const ADDRESS = '서울 구로구 구로동';
const FETCHED_AT = new Date('2026-12-25T09:05:00+09:00');
const DIRECTIONS_URL = 'https://map.kakao.com/link/to';
const DEFAULT_ICON = 'gas-station-line';

// 상표별 마커 아이콘
function getBrandIcon(value: string) {
  const brand = BRANDS.find((item) => item.value === value);

  return brand?.logo
    ? { logo: brand.logo }
    : { icon: brand?.icon ?? DEFAULT_ICON };
}

const STATIONS: ComponentProps<typeof ListPanel>['stations'] = mockStations.map(
  ({ id, name, distance, address, price, lat, lng }) => ({
    id,
    name,
    distance,
    address,
    value: price,
    href: `${DIRECTIONS_URL}/${encodeURIComponent(name)},${lat},${lng}`,
  }),
);

const MARKERS: MapItem[] = mockStations.map(
  ({ id, name, brand, price, lat, lng }) => ({
    ...getBrandIcon(brand),
    id,
    target: TARGET,
    name,
    value: price,
    lat,
    lng,
  }),
);

export default function NearFuel() {
  const mapRef = useRef<MapHandle>(null);
  const [radius, setRadius] = useState<Radius>('3');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  // 선택한 주유소 id
  const [selectedId, setSelectedId] = useState<string>();
  // 바텀 시트 상태
  const [panel, setPanel] = useState({ height: 0, dragging: false });

  // 카드, 마커 선택과 선택 해제
  const handleSelect = (id: string) => {
    setSelectedId((current) => (current === id ? undefined : id));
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
            onRadiusChange={(value) => setRadius(value as Radius)}
          />
        }
        target={TARGET}
        onTargetChange={() => {}}
        fetchedAt={FETCHED_AT}
        filters={BRANDS}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        stations={STATIONS}
        selectedId={selectedId}
        onSelect={handleSelect}
        empty={null}
        onRefresh={() => {}}
        onLocate={() => mapRef.current?.moveToCenter()}
        onHeightChange={(height, dragging) => setPanel({ height, dragging })}
      />
      <div className={styles['map-area']}>
        <Map
          ref={mapRef}
          center={CENTER}
          markers={MARKERS}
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
