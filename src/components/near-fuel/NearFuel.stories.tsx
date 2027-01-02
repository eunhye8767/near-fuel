// src/components/near-fuel/NearFuel.stories.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { screen, spyOn } from 'storybook/test';
import preview from '@sb-config/preview';
import type { Coords } from '@/hooks/useGeolocation';
import NearFuel from './NearFuel';
import { MOCK_STATIONS, stationsQuery, type Target } from './stations';

interface ClientProviderProps {
  createClient: () => QueryClient;
  children: ReactNode;
}

const TARGETS: Target[] = ['gas', 'ev'];
const FETCHED_AT = '2026-12-25T09:05:00+09:00';
// 내 위치
const LOCATION: Coords = { lat: 37.4852, lng: 126.9014 };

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

// 조회 결과를 미리 지정한 QueryClient 생성
function createLoadedClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity } },
  });

  TARGETS.forEach((target) => {
    client.setQueryData(stationsQuery(target, LOCATION).queryKey, {
      fetchedAt: FETCHED_AT,
      stations: MOCK_STATIONS[target],
    });
  });

  return client;
}

// 끝나지 않는 조회를 시작한 QueryClient 생성
function createLoadingClient() {
  const client = new QueryClient();

  TARGETS.forEach((target) => {
    client.query({
      ...stationsQuery(target, LOCATION),
      queryFn: () => new Promise<never>(() => {}),
    });
  });

  return client;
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
export const LocationDenied = meta.story({ beforeEach: mockLocationDenied });

// 위치 권한 차단, 안내 팝업을 닫은 뒤 위치 없음 화면
export const NoLocation = meta.story({
  beforeEach: mockLocationDenied,
  play: async ({ userEvent }) => {
    await userEvent.click(await screen.findByRole('button', { name: '닫기' }));
  },
});
