// src/components/search/Search.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs, useEffect, useState } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import preview from '@sb-config/preview';
import BoxButton from '@/components/button/BoxButton';
import Search, { type SearchResult } from './Search';

type SearchProps = ComponentProps<typeof Search>;

const KEYWORD = '한빛';
// 요청 응답 대기 ms
const RESPONSE_TIME = 1000;
const PAGE_SIZE = 15;
const MAX_RESULTS = 45;
// 페이지별 지역
const DISTRICTS = ['서울 구로구', '서울 금천구', '경기 광명시'];
// {k} 검색어 치환
const PLACES = [
  '{k}역 2호선',
  '신{k}역 7호선',
  '{k}동 행정복지센터',
  '{k}근린공원',
  '{k}초등학교',
  '{k}중학교',
  '{k}도서관',
  '{k}전통시장',
  '{k}우체국',
  '{k}보건소',
  '{k}체육센터',
  '{k}어린이공원',
  '{k}문화센터',
  '{k}아파트',
  '{k}종합병원',
];

// 페이지별 목 데이터 생성, 첫 페이지의 첫 결과는 주소
function makeResults(keyword: string, page: number): SearchResult[] {
  const district = DISTRICTS[page % DISTRICTS.length];
  const start = page * PAGE_SIZE;
  const area = { type: 'address' as const, name: `${district} ${keyword}동` };
  const places = PLACES.map((place, index) => ({
    type: 'place' as const,
    name: place.replaceAll('{k}', keyword),
    address: `${district} ${keyword}로 ${12 + index * 4}`,
    jibun: `${district} ${keyword}동 ${101 + index * 7}`,
  }));

  return (page === 0 ? [area, ...places] : places)
    .slice(0, PAGE_SIZE)
    .map((result, index) => ({
      ...result,
      id: `result-${start + index}`,
      distance: (start + index + 1) * 0.3,
    }));
}

// 검색, 더보기 요청 모킹
function SearchExample(args: SearchProps) {
  const [, updateArgs] = useArgs<SearchProps>();
  // 응답 후 반영할 args
  const [response, setResponse] = useState<Partial<SearchProps> | null>(null);

  useEffect(() => {
    if (!response) return;

    const timer = setTimeout(() => {
      updateArgs(response);
      setResponse(null);
    }, RESPONSE_TIME);

    return () => clearTimeout(timer);
  }, [response, updateArgs]);

  const handleSearch = (keyword: string) => {
    updateArgs({
      keyword,
      loading: true,
      hasMore: false,
      loadingMore: false,
      error: false,
    });
    setResponse({
      loading: false,
      results: makeResults(keyword, 0),
      hasMore: true,
    });
  };

  const handleMore = () => {
    const results = [
      ...args.results,
      ...makeResults(args.keyword ?? KEYWORD, args.results.length / PAGE_SIZE),
    ];

    updateArgs({ loadingMore: true });
    setResponse({
      loadingMore: false,
      results,
      hasMore: results.length < MAX_RESULTS,
    });
  };

  return (
    <>
      <BoxButton variant="secondary" onClick={() => updateArgs({ open: true })}>
        검색 열기
      </BoxButton>
      <Search
        {...args}
        onClose={() => updateArgs({ open: false })}
        onSearch={handleSearch}
        onMore={handleMore}
      />
    </>
  );
}

const meta = preview.meta({
  title: 'Components/Search',
  component: Search,
  parameters: {
    layout: 'centered',
    controls: { exclude: ['results'] },
    viewport: {
      options: {
        mobile: {
          name: '모바일 390',
          styles: { width: '390px', height: '844px' },
          type: 'mobile',
        },
        pc: {
          name: 'PC 1440',
          styles: { width: '1440px', height: '900px' },
          type: 'desktop',
        },
      },
    },
  },
  globals: { viewport: { value: 'mobile', isRotated: false } },
  args: {
    open: false,
    results: [],
    loading: false,
    hasMore: false,
    loadingMore: false,
    error: false,
    onClose: () => {},
    onSearch: () => {},
    onMore: () => {},
    onLocate: fn(),
    onSelect: fn(),
  },
  argTypes: {
    keyword: { control: 'text' },
  },
  render: (args) => SearchExample(args),
});

// 검색 전 상태
export const Default = meta.story();

// 주소, 장소 묶음과 검색어 강조
export const Result = meta.story({
  args: {
    keyword: KEYWORD,
    results: [
      {
        id: 'area',
        type: 'address',
        name: '서울 구로구 한빛동',
        distance: 0.8,
      },
      {
        id: 'road',
        type: 'address',
        name: '서울 구로구 한빛로 300',
        jibun: '서울 구로구 한빛동 182-4',
        distance: 1.5,
      },
      {
        id: 'station',
        type: 'place',
        name: '한빛역 2호선',
        address: '서울 구로구 한빛로 지하 120',
        jibun: '서울 구로구 한빛동 245-3',
        distance: 0.4,
      },
      {
        id: 'transfer',
        type: 'place',
        name: '신한빛역 7호선',
        address: '서울 구로구 신한빛로 지하 35',
        jibun: '서울 구로구 한빛동 512-1',
        distance: 1.2,
      },
    ],
  },
});

// 긴 이름과 주소의 줄바꿈
export const LongText = meta.story({
  args: {
    keyword: KEYWORD,
    results: [
      {
        id: 'convention',
        type: 'place',
        name: '한빛국제컨벤션센터 제2전시장 동문 앞 광역버스 환승정류장',
        address:
          '경기 광명시 한빛산업단지로 1234번길 56-78 한빛테크노밸리 지식산업센터 B동',
        jibun: '경기 광명시 한빛동 1234-5678 한빛테크노밸리 지식산업센터 B동',
        distance: 12.3,
      },
      {
        id: 'tower',
        type: 'place',
        name: 'HANBITINTERNATIONALBUSINESSTOWERWESTGATE',
        address: '서울 구로구 한빛디지털로 300 한빛비즈니스타워',
        jibun: '서울 구로구 한빛동 1004-12',
        distance: 3.8,
      },
    ],
  },
});

// 더보기 결과 추가
export const More = meta.story({
  args: {
    keyword: KEYWORD,
    results: makeResults(KEYWORD, 0),
    hasMore: true,
  },
});

// 스켈레톤
export const Loading = meta.story({
  args: { keyword: KEYWORD, loading: true },
});

// 결과 없음
export const NoResult = meta.story({
  args: { keyword: '한빛한빛' },
});

// 검색 요청 실패
export const Error = meta.story({
  args: { keyword: KEYWORD, error: true },
});

// PC 화면
export const Pc = meta.story({
  globals: { viewport: { value: 'pc', isRotated: false } },
  args: {
    keyword: KEYWORD,
    results: makeResults(KEYWORD, 0),
    hasMore: true,
  },
});
