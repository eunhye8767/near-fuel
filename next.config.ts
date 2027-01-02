// next.config.ts

import type { NextConfig } from 'next';
import { SASS_OPTIONS } from './sass.config.ts';

type TurbopackRule = NonNullable<
  NonNullable<NextConfig['turbopack']>['rules']
>[string];

// 아이콘, 로고 초기화, 크기는 CSS로 제어
function svgrRule(currentColor: boolean): TurbopackRule {
  return {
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
                    convertColors: currentColor
                      ? { currentColor: true }
                      : false,
                    // 파일 간 id 충돌 방지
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
  };
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // SCSS @use 경로 기준, breakpoint 전달
  sassOptions: SASS_OPTIONS,
  // 폴더별 svg 변환 방식
  turbopack: {
    rules: {
      // 아이콘, 색은 CSS로 제어
      '**/images/icon/*.svg': svgrRule(true),
      // 로고, 원래 색 유지
      '**/images/logo/*.svg': svgrRule(false),
      // 모션 svg, 초기화 제외
      '**/images/motion/*.svg': {
        loaders: [{ loader: '@svgr/webpack', options: { svgo: false } }],
        as: '*.js',
      },
    },
  },
  // 예전 작업물 주소 이동
  redirects() {
    return [
      {
        source: '/:folder(pf23|itt|test|pf-bbmarket|work|skills)/:path*',
        destination: 'https://lab.leh87.kr/:folder/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
