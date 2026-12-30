// src/stories/placeholder/pages.ts

import type { PlaceholderItem } from './Placeholder';

// 출처 삭제된 화면산출물 screens.ts
export const PAGES = {
  Main: {
    Default: {
      name: '기본',
      detail: '메인 > 주유소 탭',
      note: '메인 진입 시 기본 탭',
    },
    Loading: {
      name: '로딩',
      detail: '메인 > 주유소 탭',
      note: '전기 탭 동일',
    },
    Selected: {
      name: '선택',
      detail: '메인 > 주유소 탭',
      note: '마커, 목록 아이템 선택 연동\n전기 탭 동일',
    },
    BrandFilter: {
      name: '브랜드 선택',
      detail: '메인 > 주유소 탭',
    },
    Empty: {
      name: '빈 화면',
      detail: '메인 > 주유소 탭',
    },
    ApiError: {
      name: '오류',
      detail: '메인 > 주유소 탭',
      note: '시안, 문구 미정\nAPI 호출 실패, 호출 제한 초과\n전기 탭 동일',
    },
    ListExpanded: {
      name: '목록 펼침',
      detail: '메인 > 주유소 탭',
      note: '전기 탭 동일',
    },
    RadiusSelect: {
      name: '반경 선택',
      detail: '메인 > 주유소 탭',
      note: '전기 탭 동일',
    },
    Searched: {
      name: '검색 후',
      detail: '메인 > 주유소 탭',
      note: "타이틀 '이 주변'\n전기 탭 동일",
    },
    MapMoved: {
      name: '지도 이동 후',
      detail: '메인 > 주유소 탭',
      note: '이 위치에서 다시 찾기\n전기 탭 동일',
    },
    EvDefault: {
      name: '기본',
      detail: '메인 > 전기 탭',
    },
    EvTypeFilter: {
      name: '충전 타입 선택',
      detail: '메인 > 전기 탭',
    },
    EvEmpty: {
      name: '빈 화면',
      detail: '메인 > 전기 탭',
    },
    LocationPrompt: {
      name: '안내',
      detail: '메인 > 위치 권한',
    },
    NoLocation: {
      name: '권한 없음',
      detail: '메인 > 위치 권한',
      note: '안내 닫은 뒤 화면',
    },
  },
  Search: {
    Default: {
      name: '기본',
      detail: '위치 검색 > 검색',
      note: '모바일 전체 화면, PC 팝업\n입력칸 기존 주소 채움',
    },
    Station: {
      name: '지하철역',
      detail: '위치 검색 > 검색 결과',
    },
    Building: {
      name: '건물',
      detail: '위치 검색 > 검색 결과',
    },
    Address: {
      name: '주소',
      detail: '위치 검색 > 검색 결과',
    },
    More: {
      name: '더보기',
      detail: '위치 검색 > 검색 결과',
      note: '15개 단위 추가, 마지막 페이지 버튼 숨김',
    },
    NoResult: {
      name: '결과 없음',
      detail: '위치 검색 > 검색 결과',
      note: '검색어 강조',
    },
  },
} satisfies Record<string, Record<string, PlaceholderItem>>;
