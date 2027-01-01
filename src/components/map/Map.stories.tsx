// src/components/map/Map.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs, useRef, useState } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import preview from '@sb-config/preview';
import Empty from '@/components/empty/Empty';
import ListPanel from '@/components/list-panel/ListPanel';
import PageTitle from '@/components/page-title/PageTitle';
import Map, { type MapHandle, type MapItem } from './Map';
import styles from './Map.stories.module.scss';

type MapProps = ComponentProps<typeof Map>;
type ListPanelProps = ComponentProps<typeof ListPanel>;
type Target = ListPanelProps['target'];
type Radius = ComponentProps<typeof PageTitle>['radius'];
// id, target을 뺀 마커 항목, icon과 logo 중 하나만 전달하는 조건 유지
type MarkerData<Item = MapItem> = Item extends MapItem
  ? Omit<Item, 'id' | 'target'>
  : never;

const HREF = 'https://map.kakao.com/';
const CENTER = { lat: 37.4852, lng: 126.9014 };
const FETCHED_AT = new Date('2026-12-25T09:05:00+09:00');

// 탭별 필터와 장소, 이름과 값은 ListPanel 스토리 기준
const TARGETS: Record<
  Target,
  {
    filters: ListPanelProps['filters'];
    // 주소 번지 시작 번호
    addressStart: number;
    places: {
      // 기준 위치에서 거리 km
      distance: number;
      marker: MarkerData;
    }[];
  }
> = {
  gas: {
    filters: [
      { value: 'sk-energy', label: 'SK에너지', icon: 'gas-station-line' },
      { value: 'gs-caltex', label: 'GS칼텍스', logo: 'gs-caltex' },
      { value: 's-oil', label: 'S-OIL', logo: 's-oil' },
      {
        value: 'hyundai-oilbank',
        label: '현대오일뱅크',
        logo: 'hyundai-oilbank',
      },
      { value: 'altteul', label: '알뜰', logo: 'altteul' },
      { value: 'own-brand', label: '자가상표', icon: 'gas-station-line' },
    ],
    addressStart: 127,
    places: [
      {
        distance: 0.5,
        marker: {
          name: '한빛주유소',
          value: 1650,
          logo: 's-oil',
          lat: 37.4884,
          lng: 126.9054,
        },
      },
      {
        distance: 0.8,
        marker: {
          name: '한빛셀프주유소',
          value: 1655,
          logo: 'gs-caltex',
          lat: 37.4784,
          lng: 126.8983,
        },
      },
      {
        distance: 1.2,
        marker: {
          name: '한빛에너지주유소',
          value: 1662,
          icon: 'gas-station-line',
          lat: 37.4906,
          lng: 126.8896,
        },
      },
      {
        distance: 1.6,
        marker: {
          name: '한빛대로주유소',
          value: 1668,
          logo: 'hyundai-oilbank',
          lat: 37.478,
          lng: 126.9171,
        },
      },
      {
        distance: 1.9,
        marker: {
          name: '한빛중앙주유소',
          value: 1674,
          logo: 'altteul',
          lat: 37.5023,
          lng: 126.9014,
        },
      },
      {
        distance: 2.3,
        marker: {
          name: '한빛공원주유소',
          value: 1680,
          logo: 's-oil',
          lat: 37.4781,
          lng: 126.8769,
        },
      },
      {
        distance: 2.8,
        marker: {
          name: '한빛사거리주유소',
          value: 1695,
          icon: 'gas-station-line',
          lat: 37.4615,
          lng: 126.9122,
        },
      },
    ],
  },
  ev: {
    filters: [
      { value: 'dc-combo', label: 'DC콤보', icon: 'ev-dc-combo-line' },
      { value: 'nacs', label: 'NACS(테슬라)', icon: 'ev-nacs-line' },
      { value: 'ac', label: 'AC완속', icon: 'ev-ac-line' },
      { value: 'chademo', label: '차데모', icon: 'ev-chademo-line' },
    ],
    addressStart: 227,
    places: [
      {
        distance: 0.3,
        marker: {
          name: '한빛충전소',
          value: 100,
          icon: 'ev-dc-combo-line',
          lat: 37.4847,
          lng: 126.9047,
        },
      },
      {
        distance: 0.7,
        marker: {
          name: '한빛빌딩충전소',
          value: 50,
          icon: 'ev-multi-line',
          lat: 37.4907,
          lng: 126.8974,
        },
      },
      {
        distance: 1.1,
        marker: {
          name: '한빛주차장충전소',
          value: 200,
          icon: 'ev-nacs-line',
          lat: 37.4776,
          lng: 126.8934,
        },
      },
      {
        distance: 1.5,
        marker: {
          name: '한빛대로충전소',
          value: 100,
          icon: 'ev-dc-combo-line',
          lat: 37.492,
          lng: 126.9161,
        },
      },
      {
        distance: 1.8,
        marker: {
          name: '한빛중앙충전소',
          value: 7,
          icon: 'ev-ac-line',
          lat: 37.469,
          lng: 126.9014,
        },
      },
      {
        distance: 2.4,
        marker: {
          name: '한빛공원충전소',
          value: 350,
          icon: 'ev-multi-line',
          lat: 37.489,
          lng: 126.8746,
        },
      },
      {
        distance: 2.9,
        marker: {
          name: '한빛사거리충전소',
          value: 100,
          icon: 'ev-chademo-line',
          lat: 37.5078,
          lng: 126.9178,
        },
      },
    ],
  },
};

function getMarkers(target: Target): MapItem[] {
  return TARGETS[target].places.map(({ marker }, index) => ({
    ...marker,
    id: `${target}-${index}`,
    target,
  }));
}

// 마커와 같은 id의 카드
function getStations(target: Target): ListPanelProps['stations'] {
  const { addressStart, places } = TARGETS[target];

  return places.map(({ distance, marker: { name, value } }, index) => ({
    id: `${target}-${index}`,
    name,
    distance,
    value,
    address: `서울 구로구 디지털로 ${addressStart + index}`,
    href: HREF,
  }));
}

// 마커 선택과 Controls 연동
function MapExample(args: MapProps) {
  const [, updateArgs] = useArgs<MapProps>();

  return (
    <Map
      {...args}
      onSelect={(id) =>
        updateArgs({ selectedId: id === args.selectedId ? undefined : id })
      }
    />
  );
}

// ListPanel과 함께 표시, 카드와 마커 선택 연동
function PanelExample(args: MapProps) {
  const [, updateArgs] = useArgs<MapProps>();
  const [radius, setRadius] = useState<Radius>('3');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [panel, setPanel] = useState({ height: 0, dragging: false });
  const mapRef = useRef<MapHandle | null>(null);
  const target = args.markers[0]?.target ?? 'gas';

  const handleSelect = (id: string) =>
    updateArgs({ selectedId: id === args.selectedId ? undefined : id });

  return (
    <>
      <ListPanel
        title={
          <PageTitle
            area="my"
            target={target}
            radius={radius}
            onRadiusChange={(value) => setRadius(value as Radius)}
          />
        }
        target={target}
        onTargetChange={(next) => {
          setSelectedFilters([]);
          updateArgs({ markers: getMarkers(next), selectedId: undefined });
        }}
        fetchedAt={FETCHED_AT}
        filters={TARGETS[target].filters}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        stations={getStations(target)}
        selectedId={args.selectedId}
        onSelect={handleSelect}
        empty={
          <Empty
            icon="location-radius"
            title={'현재 3km 안에\n현대오일뱅크 주유소가 없습니다.'}
            highlight="3km"
          />
        }
        onRefresh={() => {}}
        onLocate={() => mapRef.current?.moveToCenter()}
        onHeightChange={(height, dragging) => setPanel({ height, dragging })}
      />
      <Map
        {...args}
        ref={mapRef}
        panelHeight={panel.height}
        panelDragging={panel.dragging}
        onSelect={handleSelect}
      />
    </>
  );
}

const meta = preview.meta({
  title: 'Components/Map',
  component: Map,
  parameters: {
    layout: 'centered',
    controls: { exclude: ['markers', 'ref'] },
    viewport: {
      options: {
        mobile: {
          name: '모바일 390',
          styles: { width: '390px', height: '844px' },
          type: 'mobile',
        },
        pc: {
          name: 'PC 1440',
          styles: { width: '1440px', height: '900px' },
          type: 'desktop',
        },
      },
    },
  },
  globals: { viewport: { value: 'mobile', isRotated: false } },
  args: {
    center: CENTER,
    level: 5,
    markers: getMarkers('gas'),
    myLocation: CENTER,
    onSelect: () => {},
    onMove: fn(),
    onError: fn(),
  },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
  render: (args) => MapExample(args),
});

// 주유소
export const Default = meta.story();

// 충전소
export const Ev = meta.story({ args: { markers: getMarkers('ev') } });

// 모바일 바텀 시트
export const Panel = meta.story({
  render: (args) => PanelExample(args),
});

// PC 패널
export const Pc = meta.story({
  args: { panelWidth: 420 },
  globals: { viewport: { value: 'pc', isRotated: false } },
  render: (args) => PanelExample(args),
});
