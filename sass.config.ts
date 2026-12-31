// sass.config.ts

import { BREAKPOINT } from './src/constants/breakpoint.ts';

// abstracts/variables의 $breakpoint 전달 값
const BREAKPOINT_MAP = Object.entries(BREAKPOINT)
  .map(([key, value]) => `'${key}': ${value}px`)
  .join(', ');

// next.config.ts, .storybook/main.ts 공통 Sass 옵션
export const SASS_OPTIONS = {
  // SCSS @use 경로 기준
  loadPaths: ['src/styles'],
  additionalData: `@use 'abstracts/variables' with ($breakpoint: (${BREAKPOINT_MAP}));`,
};
