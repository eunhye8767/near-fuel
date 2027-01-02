// src/components/near-fuel/NearFuel.stories.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import {
  screen,
  spyOn,
  waitForElementToBeRemoved,
  within,
  type UserEventObject,
} from 'storybook/test';
import preview from '@sb-config/preview';
import type { Coords } from '@/hooks/useGeolocation';
import { getDistance } from '@/lib/distance';
import NearFuel from './NearFuel';
import { addressQuery, placesQuery, type Place } from './places';
import {
  MOCK_STATIONS,
  moveStations,
  roundCoords,
  stationsQuery,
  type Target,
} from './stations';

interface ClientProviderProps {
  createClient: () => QueryClient;
  children: ReactNode;
}

const TARGETS: Target[] = ['gas', 'ev'];
const FETCHED_AT = '2026-12-25T09:05:00+09:00';
// 내 위치
const LOCATION: Coords = { lat: 37.4852, lng: 126.9014 };
const LOCATION_ADDRESS = '서울 구로구 구로동';
const KEYWORD = '중동역';
// 선택할 검색 결과
const PLACE: Place = {
  id: 'jungdong',
  type: 'place',
  name: '중동역 1호선',
  address: '경기 부천시 한빛로 100',
  jibun: '경기 부천시 중동 100-1',
  lat: 37.4866,
  lng: 126.7643,
};
const PLACE_ADDRESS = '경기 부천시 중동';
// 지도를 드래그한 위치의 주소
const MOVED_ADDRESS = '서울 구로구 가리봉동';
// 지도 가로 드래그 거리 px
const DRAG_DISTANCE = 100;
// 지도 표시, 목록 로딩 대기 ms
const WAIT_OPTIONS = Object.freeze({ timeout: 10000 });
const PLACES: Place[] = [
  PLACE,
  {
    id: 'sinjungdong',
    type: 'place',
    name: '신중동역 7호선',
    address: '경기 부천시 한빛로 200',
    jibun: '경기 부천시 중동 200-1',
    lat: 37.5031,
    lng: 126.7759,
  },
];

// 브라우저 위치 조회 대체, 원래 값 복원 함수 반환
function mockWatchPosition(watchPosition: Geolocation['watchPosition']) {
  const spy = spyOn(navigator.geolocation, 'watchPosition').mockImplementation(
    watchPosition,
  );

  return () => spy.mockRestore();
}

// 내 위치 조회 완료
function mockLocation() {
  const position = {
    coords: {
      latitude: LOCATION.lat,
      longitude: LOCATION.lng,
      heading: null,
    },
  } as GeolocationPosition;

  return mockWatchPosition((onSuccess) => {
    queueMicrotask(() => onSuccess(position));

    return 0;
  });
}

// 위치 권한 차단
function mockLocationDenied() {
  const { PERMISSION_DENIED } = GeolocationPositionError;
  const error = {
    code: PERMISSION_DENIED,
    PERMISSION_DENIED,
  } as GeolocationPositionError;

  return mockWatchPosition((_, onError) => {
    queueMicrotask(() => onError?.(error));

    return 0;
  });
}

// 드래그한 위치의 주소 변환 요청 대체, 원래 값 복원 함수 반환
function mockMovedAddress() {
  const { fetch } = window;
  const spy = spyOn(window, 'fetch').mockImplementation(async (input, init) =>
    String(input).startsWith('/api/address')
      ? new Response(JSON.stringify({ address: MOVED_ADDRESS }))
      : fetch(input, init),
  );

  return () => spy.mockRestore();
}

// 내 위치가 있으면 거리를 포함한 검색 결과
function createPlaces(location?: Coords) {
  return location
    ? PLACES.map((place) => ({
        ...place,
        distance: getDistance(location, place),
      }))
    : PLACES;
}

// 조회 결과를 미리 지정한 QueryClient 생성
function createLoadedClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity } },
  });

  TARGETS.forEach((target) => {
    [LOCATION, PLACE].forEach((center) => {
      client.setQueryData(stationsQuery(target, center).queryKey, {
        fetchedAt: FETCHED_AT,
        stations: moveStations(MOCK_STATIONS[target], roundCoords(center)),
      });
    });
  });
  client.setQueryData(addressQuery(LOCATION).queryKey, {
    address: LOCATION_ADDRESS,
  });
  client.setQueryData(addressQuery(PLACE).queryKey, { address: PLACE_ADDRESS });
  [LOCATION, undefined].forEach((location) => {
    client.setQueryData(placesQuery({ keyword: KEYWORD, location }).queryKey, {
      pages: [{ places: createPlaces(location), hasMore: false }],
      pageParams: [1],
    });
  });

  return client;
}

// 끝나지 않는 조회를 시작한 QueryClient 생성
function createLoadingClient() {
  const client = new QueryClient();

  client.setQueryData(addressQuery(LOCATION).queryKey, {
    address: LOCATION_ADDRESS,
  });
  TARGETS.forEach((target) => {
    client.query({
      ...stationsQuery(target, LOCATION),
      queryFn: () => new Promise<never>(() => {}),
    });
  });

  return client;
}

// 팝업 열림 애니메이션 종료 대기
async function findOpenedDialog(name: string) {
  const dialog = await screen.findByRole('dialog', { name });
  const animations = [dialog.parentElement, dialog].flatMap(
    (element) => element?.getAnimations() ?? [],
  );

  await Promise.all(animations.map(({ finished }) => finished));

  return dialog;
}

// 검색 팝업에서 검색 후 결과 선택
async function selectPlace(userEvent: UserEventObject) {
  const dialog = await findOpenedDialog('주소 검색');
  const { getByRole, findByRole } = within(dialog);

  await userEvent.type(getByRole('searchbox'), `${KEYWORD}{Enter}`);
  await userEvent.click(
    await findByRole('button', { name: new RegExp(`^${PLACE.name}`) }),
  );
  await waitForElementToBeRemoved(dialog);
}

// 지도 표시 후 주소 버튼 왼쪽의 지도 드래그, 다시 찾기 버튼 반환
async function dragMap(userEvent: UserEventObject) {
  await screen.findByRole('img', { name: '내 위치' }, WAIT_OPTIONS);

  const { left, top, height } = screen
    .getByRole('button', { name: /위치 검색/ })
    .getBoundingClientRect();
  const start = { clientX: left / 2, clientY: top + height / 2 };
  const end = { ...start, clientX: start.clientX + DRAG_DISTANCE };
  const target =
    document.elementFromPoint(start.clientX, start.clientY) ?? document.body;

  await userEvent.pointer([
    { keys: '[MouseLeft>]', target, coords: start },
    { target, coords: end },
    { keys: '[/MouseLeft]', target, coords: end },
  ]);

  return screen.findByRole('button', { name: '이 위치에서 다시 찾기' });
}

// 스토리별 QueryClient 생성
function ClientProvider({ createClient, children }: ClientProviderProps) {
  const [client] = useState(createClient);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const meta = preview.meta({
  title: 'Pages/NearFuel',
  component: NearFuel,
  parameters: {
    layout: 'fullscreen',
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
  beforeEach: mockLocation,
  decorators: [
    (Story) => (
      <ClientProvider createClient={createLoadedClient}>
        <Story />
      </ClientProvider>
    ),
  ],
});

// 모바일 바텀 시트
export const Default = meta.story();

// PC 패널
export const Pc = meta.story({
  globals: { viewport: { value: 'pc', isRotated: false } },
});

// 주유소 탭, 목록 로딩 중
export const Loading = meta.story({
  decorators: [
    (Story) => (
      <ClientProvider createClient={createLoadingClient}>
        <Story />
      </ClientProvider>
    ),
  ],
});

// 반경 목록 열림
export const RadiusSelect = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: /반경/ }));
  },
});

// S-OIL 선택, 주유소 2개
export const BrandFilter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'S-OIL' }));
  },
});

// 반경 1km, 현대오일뱅크 선택, 빈 화면
export const NoResult = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: /반경/ }));
    await userEvent.click(await canvas.findByRole('option', { name: '1km' }));
    await userEvent.click(canvas.getByRole('button', { name: '현대오일뱅크' }));
  },
});

// 전기 탭, 충전소 7개
export const Ev = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: '전기' }));
  },
});

// 전기 탭, DC콤보 선택, 충전소 4개
export const EvTypeFilter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: '전기' }));
    await userEvent.click(
      await canvas.findByRole('button', { name: 'DC콤보' }),
    );
  },
});

// 전기 탭, 반경 1km, AC완속 선택, 빈 화면
export const EvNoResult = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: '전기' }));
    await userEvent.click(canvas.getByRole('combobox', { name: /반경/ }));
    await userEvent.click(await canvas.findByRole('option', { name: '1km' }));
    await userEvent.click(canvas.getByRole('button', { name: 'AC완속' }));
  },
});

// 위치 권한 차단, 안내 팝업 열림
export const LocationDenied = meta.story({
  beforeEach: mockLocationDenied,
  play: async () => {
    await findOpenedDialog('위치 권한이 꺼져 있습니다.');
  },
});

// 위치 권한 차단, 안내 팝업을 닫은 뒤 위치 없음 화면
export const NoLocation = meta.story({
  beforeEach: mockLocationDenied,
  play: async ({ userEvent }) => {
    await userEvent.click(await screen.findByRole('button', { name: '닫기' }));
  },
});

// 주소 버튼 클릭, 검색 팝업 열림
export const SearchOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /위치 검색/ }));
    await findOpenedDialog('주소 검색');
  },
});

// 검색 결과 선택, 내 위치 기준 거리
export const Searched = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /위치 검색/ }));
    await selectPlace(userEvent);
  },
});

// 위치 권한 차단, 안내 팝업에서 검색 결과 선택, 거리 없음
export const SearchedNoLocation = meta.story({
  beforeEach: mockLocationDenied,
  play: async ({ userEvent }) => {
    const dialog = await findOpenedDialog('위치 권한이 꺼져 있습니다.');

    await userEvent.click(
      within(dialog).getByRole('button', { name: '주소 검색' }),
    );
    await selectPlace(userEvent);
  },
});

// 지도 드래그, 다시 찾기 버튼 표시
export const MapMoved = meta.story({
  play: async ({ userEvent }) => {
    await dragMap(userEvent);
  },
});

// 드래그한 위치에서 다시 찾기, 내 위치 기준 거리
export const MapSearched = meta.story({
  beforeEach: mockMovedAddress,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await dragMap(userEvent));
    await canvas.findAllByRole('link', { name: /길찾기/ }, WAIT_OPTIONS);
  },
});
