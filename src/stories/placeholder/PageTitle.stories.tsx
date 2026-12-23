// src/stories/placeholder/PageTitle.stories.tsx

import preview from '../../../.storybook/preview';
import { COMPONENTS } from './components';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Components/PageTitle',
  component: Placeholder,
});

export const Default = meta.story({ args: COMPONENTS.PageTitle });
