// .storybook/main.ts

import { defineMain } from '@storybook/nextjs-vite/node';
import { mergeConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

export default defineMain({
  stories: ['../src/**/*.stories.tsx'],
  addons: ['storybook-addon-pseudo-states', '@storybook/addon-a11y'],
  // 사이드바 분류 순서
  storySorts: [{ order: ['Foundation', 'Components', 'Pages'] }],
  framework: {
    name: '@storybook/nextjs-vite',
    // icon, motion 폴더 svg는 이미지 처리에서 제외, svgr로 변환
    // 11.1.0 버그로 문서의 exclude 대신 excludeFiles 사용
    options: { image: { excludeFiles: ['**/images/{icon,motion}/*.svg'] } },
  },
  viteFinal(config) {
    return mergeConfig(config, {
      // tsconfig.json @/ 경로
      resolve: { tsconfigPaths: true },
      // next.config.ts sassOptions와 동일한 @use 경로 기준
      css: { preprocessorOptions: { scss: { loadPaths: ['src/styles'] } } },
      // next.config.ts turbopack.rules와 동일한 폴더별 svg 변환
      plugins: [
        // 아이콘 초기화, 크기와 색은 CSS로 제어
        svgr({
          include: '**/images/icon/*.svg',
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
                      convertColors: { currentColor: true },
                      // 아이콘 간 id 충돌 방지
                      cleanupIds: false,
                    },
                  },
                },
                // svg 태그의 class, style 제거
                { name: 'removeAttrs', params: { attrs: 'svg:(class|style)' } },
              ],
            },
          },
        }),
        // 모션 svg, 초기화 제외
        svgr({ include: '**/images/motion/*.svg' }),
      ],
    });
  },
});
