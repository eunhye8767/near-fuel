// next.config.ts

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // SCSS @use 경로 기준
  sassOptions: {
    loadPaths: ['src/styles'],
  },
  // 폴더별 svg 변환 방식
  turbopack: {
    rules: {
      // 아이콘 초기화, 크기와 색은 CSS로 제어
      '**/images/icon/*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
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
                  {
                    name: 'removeAttrs',
                    params: { attrs: 'svg:(class|style)' },
                  },
                ],
              },
            },
          },
        ],
        as: '*.js',
      },
      // 모션 svg, 초기화 제외
      '**/images/motion/*.svg': {
        loaders: [{ loader: '@svgr/webpack', options: { svgo: false } }],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
