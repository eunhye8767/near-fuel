// src/components/my-location/MyLocation.stories.tsx

import preview from '@sb-config/preview';
import MyLocation from './MyLocation';
import styles from './MyLocation.stories.module.scss';

const meta = preview.meta({
  title: 'Components/MyLocation',
  component: MyLocation,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story();

export const Heading = meta.story({
  args: { heading: 330 },
  argTypes: {
    heading: { control: { type: 'range', min: 0, max: 359, step: 1 } },
  },
});
