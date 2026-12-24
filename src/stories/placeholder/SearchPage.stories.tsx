// src/stories/placeholder/SearchPage.stories.tsx

import preview from '@sb-config/preview';
import { PAGES } from './pages';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Pages/Search',
  component: Placeholder,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({ args: PAGES.Search.Default });

export const Station = meta.story({ args: PAGES.Search.Station });

export const Building = meta.story({ args: PAGES.Search.Building });

export const Address = meta.story({ args: PAGES.Search.Address });

export const More = meta.story({ args: PAGES.Search.More });

export const NoResult = meta.story({ args: PAGES.Search.NoResult });
