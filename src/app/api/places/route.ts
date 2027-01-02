// src/app/api/places/route.ts

import type { NextRequest } from 'next/server';
import type { Place, PlacesPage } from '@/components/near-fuel/places';
import { MAX_QUERY_LENGTH } from '@/constants/search';
import type { Coords } from '@/hooks/useGeolocation';
import { getDistance } from '@/lib/distance';
import { getErrorType, readCoords, requestKakaoLocal } from '@/lib/kakao-local';

interface SearchParams {
  query: string;
  page: number;
  // 거리 기준 좌표
  position: Coords | null;
}

interface KakaoResult<T> {
  // 마지막 페이지 여부
  meta: { is_end: boolean };
  documents: T[];
}

interface KeywordDocument {
  id: string;
  place_name: string;
  // 지번 주소
  address_name: string;
  // 도로명 주소
  road_address_name: string;
  // 경도
  x: string;
  // 위도
  y: string;
  // 거리 m
  distance: string;
}

interface AddressDocument {
  address_name: string;
  // 지번 주소
  address: { address_name: string } | null;
  // 도로명 주소
  road_address: { address_name: string } | null;
  // 경도
  x: string;
  // 위도
  y: string;
}

const MAX_PAGE = 3;
const KEYWORD_SIZE = 15;
const ADDRESS_SIZE = 10;
const METERS_PER_KM = 1000;
// 검색어와 이름의 일치 순위
const MATCH_RANK = Object.freeze({ start: 1, include: 2, none: 3 });

// 검색 조건 읽기, 잘못된 값 제외
function readParams(searchParams: URLSearchParams): SearchParams | null {
  const query = searchParams.get('query')?.trim() ?? '';
  const page = Number(searchParams.get('page') ?? 1);
  const position = readCoords(searchParams);
  const hasPosition = searchParams.has('lat') || searchParams.has('lng');
  const isValid =
    query.length > 0 &&
    query.length <= MAX_QUERY_LENGTH &&
    Number.isInteger(page) &&
    page >= 1 &&
    page <= MAX_PAGE &&
    (!hasPosition || position !== null);

  return isValid ? { query, page, position } : null;
}

// 빈 값과 이름과 같은 주소 제외
function getSubAddress(name: string, address?: string) {
  return address && address !== name ? address : undefined;
}

// 키워드 검색 결과 변환
function toKeywordPlace(document: KeywordDocument): Place {
  const { id, place_name: name, distance, x, y } = document;

  return {
    id,
    type: 'place',
    name,
    address: getSubAddress(name, document.road_address_name),
    jibun: getSubAddress(name, document.address_name),
    distance: distance ? Number(distance) / METERS_PER_KM : undefined,
    lat: Number(y),
    lng: Number(x),
  };
}

// 주소 검색 결과 변환
function toAddressPlace(document: AddressDocument): Place {
  const { address_name: name, x, y } = document;

  return {
    id: `${y},${x},${name}`,
    type: 'address',
    name,
    address: getSubAddress(name, document.road_address?.address_name),
    jibun: getSubAddress(name, document.address?.address_name),
    lat: Number(y),
    lng: Number(x),
  };
}

// 주소 검색 결과에 거리 추가, 가까운 순 정렬
function sortByDistance(places: Place[], position: Coords) {
  return places
    .map((place) => ({ ...place, distance: getDistance(position, place) }))
    .sort((a, b) => a.distance - b.distance);
}

// 공백 제거, 소문자 변환
function normalize(text: string) {
  return text.replace(/\s/g, '').toLowerCase();
}

// 이름에서 검색어 위치에 따른 순위
function getMatchRank(name: string, query: string) {
  const index = normalize(name).indexOf(normalize(query));

  if (index === 0) return MATCH_RANK.start;

  return index > 0 ? MATCH_RANK.include : MATCH_RANK.none;
}

// 키워드 검색 결과를 일치 순위, 가까운 순으로 정렬
function sortByMatch(documents: KeywordDocument[], query: string) {
  return [...documents].sort(
    (a, b) =>
      getMatchRank(a.place_name, query) - getMatchRank(b.place_name, query) ||
      Number(a.distance) - Number(b.distance),
  );
}

// 키워드 검색, 첫 페이지는 주소 검색 포함
async function searchPlaces({
  query,
  page,
  position,
}: SearchParams): Promise<PlacesPage> {
  const [keyword, address] = await Promise.all([
    requestKakaoLocal<KakaoResult<KeywordDocument>>('search/keyword', {
      query,
      page: String(page),
      size: String(KEYWORD_SIZE),
      ...(position && {
        x: String(position.lng),
        y: String(position.lat),
      }),
    }),
    page === 1
      ? requestKakaoLocal<KakaoResult<AddressDocument>>('search/address', {
          query,
          size: String(ADDRESS_SIZE),
        })
      : null,
  ]);
  const keywordDocuments = position
    ? sortByMatch(keyword.documents, query)
    : keyword.documents;
  const keywordPlaces = keywordDocuments.map(toKeywordPlace);
  const hasMore = !keyword.meta.is_end && page < MAX_PAGE;

  if (!address) return { places: keywordPlaces, hasMore };

  const addressPlaces = address.documents.map(toAddressPlace);

  return {
    places: [
      ...(position ? sortByDistance(addressPlaces, position) : addressPlaces),
      ...keywordPlaces,
    ],
    hasMore,
  };
}

export async function GET(request: NextRequest) {
  const params = readParams(request.nextUrl.searchParams);

  if (!params) return new Response(null, { status: 400 });

  try {
    return Response.json(await searchPlaces(params));
  } catch (error) {
    console.error(`위치 검색 실패: ${getErrorType(error)}`);

    return new Response(null, { status: 500 });
  }
}
