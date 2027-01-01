// .storybook/preview.ts

import addonA11y from '@storybook/addon-a11y';
import { definePreview } from '@storybook/nextjs-vite';
import { createElement } from 'react';
import storybookAddonPseudoStates from 'storybook-addon-pseudo-states';
import {
  aggro,
  pretendard,
  sCoreDream,
  tvnEnjoystories,
} from '../src/app/fonts';
import QueryProvider from '../src/components/QueryProvider';
import '../src/styles/global.scss';

export default definePreview({
  addons: [storybookAddonPseudoStates(), addonA11y()],
  // layout.tsx QueryProvider
  decorators: [
    (Story) => createElement(QueryProvider, null, createElement(Story)),
  ],
  parameters: {
    // next/navigation App Router 기준
    nextjs: { appDirectory: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // layout.tsx html 폰트 변수 클래스
  beforeAll() {
    document.documentElement.classList.add(
      pretendard.variable,
      aggro.variable,
      sCoreDream.variable,
      tvnEnjoystories.variable,
    );
  },
});
