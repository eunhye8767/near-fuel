// src/stories/placeholder/pages.ts

import type { PlaceholderItem } from './Placeholder';

// 출처 삭제된 화면산출물 screens.ts
export const PAGES = {
  Main: {
    ApiError: {
      name: '오류',
      detail: '메인 > 주유소 탭',
      note: '시안, 문구 미정\nAPI 호출 실패, 호출 제한 초과\n전기 탭 동일',
    },
    MapMoved: {
      name: '지도 이동 후',
      detail: '메인 > 주유소 탭',
      note: '이 위치에서 다시 찾기\n전기 탭 동일',
    },
  },
} satisfies Record<string, Record<string, PlaceholderItem>>;
