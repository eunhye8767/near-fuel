// src/stories/placeholder/Alert.stories.tsx

import preview from '../../../.storybook/preview';
import { COMPONENTS } from './components';
import Placeholder from './Placeholder';

const meta = preview.meta({
  title: 'Components/Alert',
  component: Placeholder,
});

export const Default = meta.story({ args: COMPONENTS.Alert });
