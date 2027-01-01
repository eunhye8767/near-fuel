// src/constants/brand.ts

import type { FilterChipItem } from '@/components/filter-chip/FilterChip';

// 주유소 상표 목록
export const BRANDS: FilterChipItem[] = [
  { value: 'sk-energy', label: 'SK에너지', icon: 'gas-station-line' },
  { value: 'gs-caltex', label: 'GS칼텍스', logo: 'gs-caltex' },
  { value: 's-oil', label: 'S-OIL', logo: 's-oil' },
  { value: 'hyundai-oilbank', label: '현대오일뱅크', logo: 'hyundai-oilbank' },
  { value: 'altteul', label: '알뜰', logo: 'altteul' },
  { value: 'own-brand', label: '자가상표', icon: 'gas-station-line' },
];
