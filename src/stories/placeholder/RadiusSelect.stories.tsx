// src/stories/placeholder/RadiusSelect.stories.tsx

import preview from '../../../.storybook/preview';
import { COMPONENTS } from './components';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Components/RadiusSelect',
  component: Placeholder,
});

export const Default = meta.story({ args: COMPONENTS.RadiusSelect });
