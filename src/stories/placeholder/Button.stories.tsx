// src/stories/placeholder/Button.stories.tsx

import preview from '../../../.storybook/preview';
import { COMPONENTS } from './components';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Components/Button',
  component: Placeholder,
});

export const Default = meta.story({ args: COMPONENTS.Button });
