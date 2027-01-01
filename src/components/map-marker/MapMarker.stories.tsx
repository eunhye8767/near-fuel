// src/components/map-marker/MapMarker.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import MapMarker from './MapMarker';
import styles from './MapMarker.stories.module.scss';

// 마커 클릭과 Controls의 selected 연동
function MapMarkerExample(args: ComponentProps<typeof MapMarker>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof MapMarker>>();

  return (
    <MapMarker
      {...args}
      onSelect={() => updateArgs({ selected: !args.selected })}
    />
  );
}

const meta = preview.meta({
  title: 'Components/MapMarker',
  component: MapMarker,
  parameters: { layout: 'centered' },
  args: {
    target: 'gas',
    name: '한빛주유소',
    value: 1650,
    selected: false,
    onSelect: () => {},
  },
  argTypes: {
    target: { control: 'inline-radio', options: ['gas', 'ev'] },
  },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
  render: (args) => MapMarkerExample(args),
});

export const Default = meta.story({ args: { logo: 's-oil' } });

// 로고 없는 상표
export const Icon = meta.story({ args: { icon: 'gas-station-line' } });

export const Ev = meta.story({
  args: {
    target: 'ev',
    name: '한빛충전소',
    value: 100,
    icon: 'ev-dc-combo-line',
  },
});

// 충전 타입 2개 이상
export const EvMulti = meta.story({
  args: {
    target: 'ev',
    name: '한빛충전소',
    value: 100,
    icon: 'ev-multi-line',
  },
});
