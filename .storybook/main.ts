// .storybook/main.ts

import { defineMain } from '@storybook/nextjs-vite/node';
import { mergeConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import { SASS_OPTIONS } from '../sass.config.ts';

// 아이콘, 로고 초기화, 크기는 CSS로 제어
function svgrPlugin(include: string, currentColor: boolean) {
  return svgr({
    include,
    svgrOptions: {
      plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
      dimensions: false,
      svgoConfig: {
        plugins: [
          {
            name: 'preset-default',
            params: {
              overrides: {
                // 크기 조절 시 잘림 방지
                removeViewBox: false,
                convertColors: currentColor ? { currentColor: true } : false,
                // 파일 간 id 충돌 방지
                cleanupIds: false,
              },
            },
          },
          // svg 태그의 class, style 제거
          { name: 'removeAttrs', params: { attrs: 'svg:(class|style)' } },
        ],
      },
    },
  });
}

export default defineMain({
  stories: ['../src/**/*.stories.tsx'],
  addons: ['storybook-addon-pseudo-states', '@storybook/addon-a11y'],
  // 사이드바 분류 순서
  storySorts: [
    {
      order: [
        'Foundation',
        'Components',
        [
          'BoxButton',
          'TextButton',
          'TileButton',
          'CircleButton',
          'CapsuleButton',
          'MoreButton',
          'Select',
          'Tab',
          'FilterChip',
          'UpdateInfo',
          'PageTitle',
          'Empty',
          'Alert',
          '*',
        ],
        'Pages',
      ],
    },
  ],
  framework: {
    name: '@storybook/nextjs-vite',
    // icon, logo, motion 폴더 svg는 이미지 처리에서 제외, svgr로 변환
    // 11.1.0 버그로 문서의 exclude 대신 excludeFiles 사용
    options: {
      image: { excludeFiles: ['**/images/{icon,logo,motion}/*.svg'] },
    },
  },
  viteFinal(config) {
    return mergeConfig(config, {
      // tsconfig.json @/ 경로
      resolve: { tsconfigPaths: true },
      // next.config.ts sassOptions와 동일한 Sass 옵션
      css: { preprocessorOptions: { scss: SASS_OPTIONS } },
      // next.config.ts turbopack.rules와 동일한 폴더별 svg 변환
      plugins: [
        // 아이콘, 색은 CSS로 제어
        svgrPlugin('**/images/icon/*.svg', true),
        // 로고, 원래 색 유지
        svgrPlugin('**/images/logo/*.svg', false),
        // 모션 svg, 초기화 제외
        svgr({ include: '**/images/motion/*.svg' }),
      ],
    });
  },
});
