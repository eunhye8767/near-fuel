// src/components/list-panel/ListPanel.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs, useState } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import preview from '@sb-config/preview';
import Empty from '@/components/empty/Empty';
import PageTitle from '@/components/page-title/PageTitle';
import ListPanel from './ListPanel';
import styles from './ListPanel.stories.module.scss';

type ListPanelProps = ComponentProps<typeof ListPanel>;
type Radius = ComponentProps<typeof PageTitle>['radius'];

const HREF = 'https://map.kakao.com/';
// 새로고침 제한의 남은 시간 ms
const LOCK_TIME = 8 * 60 * 1000;

// 탭별 필터와 목록
const TARGETS: Record<
  ListPanelProps['target'],
  Pick<ListPanelProps, 'filters' | 'stations'>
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
    stations: [
      { name: '한빛주유소', distance: 0.5, value: 1650 },
      { name: '한빛셀프주유소', distance: 0.8, value: 1655 },
      { name: '한빛에너지주유소', distance: 1.2, value: 1662 },
      { name: '한빛대로주유소', distance: 1.6, value: 1668 },
      { name: '한빛중앙주유소', distance: 1.9, value: 1674 },
      { name: '한빛공원주유소', distance: 2.3, value: 1680 },
      { name: '한빛사거리주유소', distance: 2.8, value: 1695 },
    ].map((station, index) => ({
      ...station,
      id: `gas-${index}`,
      address: `서울 구로구 디지털로 ${127 + index}`,
      href: HREF,
    })),
  },
  ev: {
    filters: [
      { value: 'dc-combo', label: 'DC콤보', icon: 'ev-dc-combo-line' },
      { value: 'nacs', label: 'NACS(테슬라)', icon: 'ev-nacs-line' },
      { value: 'ac', label: 'AC완속', icon: 'ev-ac-line' },
      { value: 'chademo', label: '차데모', icon: 'ev-chademo-line' },
    ],
    stations: [
      { name: '한빛충전소', distance: 0.3, value: 100 },
      { name: '한빛빌딩충전소', distance: 0.7, value: 50 },
      { name: '한빛주차장충전소', distance: 1.1, value: 200 },
      { name: '한빛대로충전소', distance: 1.5, value: 100 },
      { name: '한빛중앙충전소', distance: 1.8, value: 7 },
      { name: '한빛공원충전소', distance: 2.4, value: 350 },
      { name: '한빛사거리충전소', distance: 2.9, value: 100 },
    ].map((station, index) => ({
      ...station,
      id: `ev-${index}`,
      address: `서울 구로구 디지털로 ${227 + index}`,
      href: HREF,
    })),
  },
};

// 탭, 필터, 카드 선택과 Controls 연동
function ListPanelExample(args: ListPanelProps) {
  const [, updateArgs] = useArgs<ListPanelProps>();
  const [radius, setRadius] = useState<Radius>('3');

  return (
    <>
      <ListPanel
        {...args}
        title={
          <PageTitle
            area="my"
            target={args.target}
            radius={radius}
            onRadiusChange={(value) => setRadius(value as Radius)}
          />
        }
        // date 컨트롤 timestamp 값 Date 변환
        fetchedAt={args.fetchedAt && new Date(args.fetchedAt)}
        onTargetChange={(target) =>
          updateArgs({
            ...TARGETS[target],
            target,
            selectedFilters: [],
            selectedId: undefined,
          })
        }
        onFilterChange={(selectedFilters) => updateArgs({ selectedFilters })}
        onSelect={(id) =>
          updateArgs({ selectedId: id === args.selectedId ? undefined : id })
        }
      />
      <div className={styles.map} />
    </>
  );
}

const meta = preview.meta({
  title: 'Components/ListPanel',
  component: ListPanel,
  parameters: {
    layout: 'centered',
    controls: {
      exclude: ['title', 'filters', 'stations', 'empty', 'refreshLockedUntil'],
    },
    viewport: {
      options: {
        mobile: {
          name: '모바일 390',
          styles: { width: '390px', height: '844px' },
          type: 'mobile',
        },
        tablet: {
          name: '태블릿 768',
          styles: { width: '768px', height: '1024px' },
          type: 'tablet',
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
    ...TARGETS.gas,
    title: null,
    target: 'gas',
    fetchedAt: new Date('2026-12-25T09:05:00+09:00'),
    selectedFilters: [],
    loading: false,
    empty: (
      <Empty
        icon="location-radius"
        title={'현재 3km 안에\n현대오일뱅크 주유소가 없습니다.'}
        highlight="3km"
      />
    ),
    onTargetChange: () => {},
    onFilterChange: () => {},
    onSelect: () => {},
    onRefresh: fn(),
    onLocate: fn(),
  },
  argTypes: {
    target: { control: 'inline-radio', options: ['gas', 'ev'] },
    fetchedAt: { control: 'date' },
  },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
  render: (args) => ListPanelExample(args),
});

// 주유소
export const Default = meta.story();

// 충전소
export const Ev = meta.story({ args: { ...TARGETS.ev, target: 'ev' } });

// 스켈레톤
export const Loading = meta.story({ args: { loading: true } });

// 결과 없음
export const NoResult = meta.story({
  args: { stations: [], selectedFilters: ['hyundai-oilbank'] },
});

// 새로고침 비활성, 8분 남은 상태
export const RefreshDisabled = meta.story({
  loaders: [() => ({ refreshLockedUntil: Date.now() + LOCK_TIME })],
  render: (args, { loaded }) =>
    ListPanelExample({
      ...args,
      refreshLockedUntil: loaded.refreshLockedUntil,
    }),
});

// 태블릿 패널
export const Tablet = meta.story({
  globals: { viewport: { value: 'tablet', isRotated: false } },
});

// PC 패널
export const Pc = meta.story({
  globals: { viewport: { value: 'pc', isRotated: false } },
});
