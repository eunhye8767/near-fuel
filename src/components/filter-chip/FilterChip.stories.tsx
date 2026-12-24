// src/components/filter-chip/FilterChip.stories.tsx

import preview from '@sb-config/preview';
import { ICON_NAMES, LOGO_NAMES } from '@/components/icon/SvgIcon';
import FilterChip from './FilterChip';

// undefined로 변환하는 선택지
const NONE = '없음';

const meta = preview.meta({
  title: 'Components/FilterChip',
  component: FilterChip,
  parameters: { layout: 'centered' },
  argTypes: {
    icon: {
      control: 'select',
      options: [NONE, ...ICON_NAMES],
      mapping: { [NONE]: undefined },
    },
    logo: {
      control: 'select',
      options: [NONE, ...LOGO_NAMES],
      mapping: { [NONE]: undefined },
    },
  },
  args: { label: 'SK에너지', icon: 'gas-station-line', selected: false },
});

export const Default = meta.story();

export const Selected = meta.story({ args: { selected: true } });

export const Icon = meta.story({
  args: { label: 'DC콤보', icon: 'ev-dc-combo-line' },
});

export const Logo = meta.story({
  args: { label: 'S-OIL', icon: NONE, logo: 's-oil' },
});
