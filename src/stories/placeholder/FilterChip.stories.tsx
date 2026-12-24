// src/stories/placeholder/FilterChip.stories.tsx

import preview from '@sb-config/preview';
import { COMPONENTS } from './components';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Components/FilterChip',
  component: Placeholder,
});

export const Default = meta.story({ args: COMPONENTS.FilterChip });
