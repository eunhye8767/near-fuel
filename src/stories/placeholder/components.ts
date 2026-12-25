// src/stories/placeholder/components.ts

export interface PlaceholderItem {
  // 컴포넌트 이름
  name: string;
  detail: string;
  note?: string;
}

// 출처 삭제된 화면산출물 common.ts
export const COMPONENTS = {
  StationItem: {
    name: '목록 아이템',
    detail: '주유소, 충전소 카드',
  },
  Skeleton: {
    name: '스켈레톤',
    detail: '목록 로딩',
  },
  ListPanel: {
    name: '목록 패널',
    detail: '모바일 바텀시트, PC 패널',
    note: '반응형 단일 컴포넌트\n탭, 필터 칩, 기준 정보, 목록 아이템 포함',
  },
  Search: {
    name: '검색',
    detail: '모바일 화면, PC 팝업',
    note: '헤더, 입력칸, 결과 아이템 포함',
  },
  Map: {
    name: '지도',
    detail: '마커, 내 위치',
    note: '카카오맵 CustomOverlay content에 HTML 적용\n선택 마커 setZIndex로 최상단 표시',
  },
} satisfies Record<string, PlaceholderItem>;
