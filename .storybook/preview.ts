// .storybook/preview.ts

import addonA11y from '@storybook/addon-a11y';
import { definePreview } from '@storybook/nextjs-vite';
import storybookAddonPseudoStates from 'storybook-addon-pseudo-states';
import { aggro, pretendard } from '../src/app/fonts';
import '../src/styles/global.scss';

export default definePreview({
  addons: [storybookAddonPseudoStates(), addonA11y()],
  parameters: {
    // next/navigation App Router 기준
    nextjs: { appDirectory: true },
    options: {
      // 사이드바 분류 순서
      storySort: { order: ['Foundation', 'Components', 'Pages'] },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // layout.tsx html 폰트 변수 클래스
  beforeAll() {
    document.documentElement.classList.add(pretendard.variable, aggro.variable);
  },
});
