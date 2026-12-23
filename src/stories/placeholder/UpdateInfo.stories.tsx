// src/stories/placeholder/UpdateInfo.stories.tsx

import preview from '../../../.storybook/preview';
import { COMPONENTS } from './components';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Components/UpdateInfo',
  component: Placeholder,
});

export const Default = meta.story({ args: COMPONENTS.UpdateInfo });
