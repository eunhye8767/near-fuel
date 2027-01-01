// src/stories/placeholder/MainPage.stories.tsx

import preview from '@sb-config/preview';
import { PAGES } from './pages';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Pages/Main',
  component: Placeholder,
  parameters: { layout: 'fullscreen' },
});

export const Loading = meta.story({ args: PAGES.Main.Loading });

export const ApiError = meta.story({ args: PAGES.Main.ApiError });

export const Searched = meta.story({ args: PAGES.Main.Searched });

export const MapMoved = meta.story({ args: PAGES.Main.MapMoved });

export const EvDefault = meta.story({ args: PAGES.Main.EvDefault });

export const EvTypeFilter = meta.story({ args: PAGES.Main.EvTypeFilter });

export const EvEmpty = meta.story({ args: PAGES.Main.EvEmpty });

export const LocationPrompt = meta.story({ args: PAGES.Main.LocationPrompt });

export const NoLocation = meta.story({ args: PAGES.Main.NoLocation });
