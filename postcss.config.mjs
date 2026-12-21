// postcss.config.mjs

const config = {
  plugins: {
    // 논리 속성을 left · right · top · bottom으로 변환
    'postcss-logical': {},
    // browserslist 기준 벤더 프리픽스 추가
    autoprefixer: {},
  },
};

export default config;
