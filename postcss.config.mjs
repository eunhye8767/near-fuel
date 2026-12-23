// postcss.config.mjs

const config = {
  plugins: {
    // inline, block, inset 속성의 left, right, top, bottom 변환
    'postcss-logical': {},
    // browserslist 기준 벤더 프리픽스 추가
    autoprefixer: {},
  },
};

export default config;
