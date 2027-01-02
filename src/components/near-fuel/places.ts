// src/components/near-fuel/places.ts

import {
  infiniteQueryOptions,
  queryOptions,
  skipToken,
  type InfiniteData,
} from '@tanstack/react-query';
import type { SearchResult } from '@/components/search/Search';
import type { Coords } from '@/hooks/useGeolocation';
import { roundCoords } from '@/lib/coords';
import { getCoordsParams, getGcTime, HOUR, requestJson, RETRY } from './query';

export type Place = SearchResult & Coords;

export interface PlacesPage {
  places: Place[];
  // 다음 페이지 여부
  hasMore: boolean;
}

export interface AddressResult {
  // 시도, 시군구, 읍면동 주소
  address: string;
}

export interface PlaceSearch {
  keyword: string;
  // 검색 시점의 내 위치
  location?: Coords;
}

// 여러 페이지를 목록 하나로 변환, 중복 id 제외
function mergePages({ pages }: InfiniteData<PlacesPage>) {
  const ids = new Set<string>();

  return pages
    .flatMap(({ places }) => places)
    .filter(({ id }) => {
      if (ids.has(id)) return false;

      ids.add(id);

      return true;
    });
}

// 위치 검색 옵션, 검색 전에는 조회 제외
export function placesQuery(search?: PlaceSearch) {
  const position = search?.location && roundCoords(search.location);

  return infiniteQueryOptions({
    queryKey: ['near-fuel', 'places', search?.keyword, position],
    queryFn: search
      ? ({ pageParam, signal }) =>
          requestJson<PlacesPage>(
            '/api/places',
            {
              query: search.keyword,
              page: String(pageParam),
              ...(position && getCoordsParams(position)),
            },
            signal,
          )
      : skipToken,
    initialPageParam: 1,
    getNextPageParam: ({ hasMore }, _, page) =>
      hasMore ? page + 1 : undefined,
    select: mergePages,
    staleTime: HOUR,
    gcTime: getGcTime(),
    retry: RETRY,
  });
}

// 주소 변환 옵션, 기준 위치가 없으면 조회 제외
export function addressQuery(center?: Coords) {
  const position = center && roundCoords(center);

  return queryOptions({
    queryKey: ['near-fuel', 'address', position],
    queryFn: position
      ? ({ signal }) =>
          requestJson<AddressResult>(
            '/api/address',
            getCoordsParams(position),
            signal,
          )
      : skipToken,
    staleTime: HOUR,
    gcTime: getGcTime(),
    retry: RETRY,
  });
}
