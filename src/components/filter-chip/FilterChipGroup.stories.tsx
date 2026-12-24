// src/components/filter-chip/FilterChipGroup.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import FilterChipGroup from './FilterChipGroup';
import styles from './FilterChipGroup.stories.module.scss';

// 칩 선택과 Controls의 value 연동
function FilterChipGroupExample(args: ComponentProps<typeof FilterChipGroup>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof FilterChipGroup>>();

  return (
    <div className={styles.container}>
      <FilterChipGroup {...args} onChange={(value) => updateArgs({ value })} />
    </div>
  );
}

const meta = preview.meta({
  title: 'Components/FilterChipGroup',
  component: FilterChipGroup,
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
  render: (args) => FilterChipGroupExample(args),
});

// 주유소 브랜드
export const Default = meta.story();

// 전기 충전 타입
export const ChargerType = meta.story({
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
