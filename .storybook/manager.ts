// .storybook/manager.ts

import { addons } from 'storybook/manager-api';

addons.setConfig({
  layoutCustomisations: {
    // Foundation 스토리 패널 숨김
    showPanel: (state, defaultValue) =>
      state.storyId?.startsWith('foundation-') ? false : defaultValue,
  },
});
