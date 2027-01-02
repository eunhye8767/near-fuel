// src/stories/placeholder/MainPage.stories.tsx

import preview from '@sb-config/preview';
import { PAGES } from './pages';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Pages/Main',
  component: Placeholder,
  parameters: { layout: 'fullscreen' },
});

export const ApiError = meta.story({ args: PAGES.Main.ApiError });

export const MapMoved = meta.story({ args: PAGES.Main.MapMoved });
