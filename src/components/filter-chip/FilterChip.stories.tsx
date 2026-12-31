// src/components/filter-chip/FilterChip.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import FilterChip from './FilterChip';
import styles from './FilterChip.stories.module.scss';

// 칩 선택과 Controls의 value 연동
function FilterChipExample(args: ComponentProps<typeof FilterChip>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof FilterChip>>();

  return <FilterChip {...args} onChange={(value) => updateArgs({ value })} />;
}

const meta = preview.meta({
  title: 'Components/FilterChip',
  component: FilterChip,
  parameters: { layout: 'centered' },
  args: {
    'aria-label': '브랜드 필터',
    items: [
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
    value: ['s-oil'],
    onChange: () => {},
  },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
  render: (args) => FilterChipExample(args),
});

// 주유소 브랜드
export const Default = meta.story();

// 전기 충전 타입
export const Icon = meta.story({
  args: {
    'aria-label': '충전기 타입',
    items: [
      { value: 'dc-combo', label: 'DC콤보', icon: 'ev-dc-combo-line' },
      { value: 'nacs', label: 'NACS(테슬라)', icon: 'ev-nacs-line' },
      { value: 'ac', label: 'AC완속', icon: 'ev-ac-line' },
      { value: 'chademo', label: '차데모', icon: 'ev-chademo-line' },
    ],
    value: ['dc-combo'],
  },
});
