// src/app/guide/_data/screens.ts

import type { ScreenItem } from '../ia';

export const SCREEN_ITEMS: ScreenItem[] = [
  {
    name: '메인',
    detail: '주유소 탭',
    viewType: '',
    url: '/',
    status: 0,
  },
  {
    name: '메인',
    detail: '전기 탭',
    viewType: '',
    url: '/?tab=ev',
    status: 0,
  },
  {
    name: '위치 권한',
    detail: '권한 안내',
    viewType: 'm',
    url: '/?popup=location',
    status: 0,
  },
];
