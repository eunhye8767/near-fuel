// src/stories/placeholder/components.ts

export interface PlaceholderItem {
  // 컴포넌트 이름
  name: string;
  detail: string;
  note?: string;
}

// 출처 삭제된 화면산출물 common.ts
export const COMPONENTS = {
  Map: {
    name: '지도',
    detail: '마커, 내 위치',
    note: '카카오맵 CustomOverlay content에 HTML 적용\n선택 마커 setZIndex로 최상단 표시',
  },
} satisfies Record<string, PlaceholderItem>;
