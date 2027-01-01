// src/constants/ev-type.ts

import type { FilterChipItem } from '@/components/filter-chip/FilterChip';

// 충전 타입 목록
export const EV_TYPES: FilterChipItem[] = [
  { value: 'dc-combo', label: 'DC콤보', icon: 'ev-dc-combo-line' },
  { value: 'nacs', label: 'NACS(테슬라)', icon: 'ev-nacs-line' },
  { value: 'ac', label: 'AC완속', icon: 'ev-ac-line' },
  { value: 'chademo', label: '차데모', icon: 'ev-chademo-line' },
];
