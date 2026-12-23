// src/stories/placeholder/components.ts

export interface PlaceholderItem {
  // 컴포넌트 이름
  name: string;
  detail: string;
  note?: string;
}

// 출처 삭제된 화면산출물 common.ts
export const COMPONENTS = {
  Button: {
    name: '버튼',
    detail: '위치, 아이콘, 텍스트, 더보기',
  },
  Tab: {
    name: '탭',
    detail: '주유소, 전기',
  },
  FilterChip: {
    name: '필터 칩',
    detail: '브랜드, 충전 타입',
  },
  RadiusSelect: {
    name: '반경 선택',
    detail: '1, 2, 3km',
  },
  PageTitle: {
    name: '타이틀',
    detail: '상단 제목, 안내 문구',
    note: '반경 선택 포함',
  },
  UpdateInfo: {
    name: '기준 정보',
    detail: '기준 시각, 출처',
  },
  StationItem: {
    name: '목록 아이템',
    detail: '주유소, 충전소 카드',
  },
  Skeleton: {
    name: '스켈레톤',
    detail: '목록 로딩',
  },
  Empty: {
    name: '빈 화면',
    detail: '결과 없음 안내',
    note: '목록 빈 화면, 위치 권한 없음, 검색 결과 없음\n통합 여부 작업 시 결정',
  },
  Error: {
    name: '오류',
    detail: 'API 호출 실패',
    note: '시안, 문구 미정\n호출 제한 초과 포함',
  },
  Alert: {
    name: '얼럿',
    detail: '위치 권한',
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
