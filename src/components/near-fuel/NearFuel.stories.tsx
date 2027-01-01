// src/components/near-fuel/NearFuel.stories.tsx

import preview from '@sb-config/preview';
import NearFuel from './NearFuel';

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
});

// 모바일 바텀 시트
export const Default = meta.story();

// PC 패널
export const Pc = meta.story({
  globals: { viewport: { value: 'pc', isRotated: false } },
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
