// src/components/near-fuel/NearFuel.stories.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import preview from '@sb-config/preview';
import NearFuel from './NearFuel';
import { MOCK_STATIONS, stationsQuery, type Target } from './stations';

interface ClientProviderProps {
  createClient: () => QueryClient;
  children: ReactNode;
}

const TARGETS: Target[] = ['gas', 'ev'];
const FETCHED_AT = '2026-12-25T09:05:00+09:00';

// 조회 결과를 미리 지정한 QueryClient 생성
function createLoadedClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity } },
  });

  TARGETS.forEach((target) => {
    client.setQueryData(stationsQuery(target).queryKey, {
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
      ...stationsQuery(target),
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
