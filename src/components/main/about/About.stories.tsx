// src/components/main/about/About.stories.tsx

import preview from '@sb-config/preview';
import About from './About';
import styles from './About.stories.module.scss';

const meta = preview.meta({
  title: 'Components/About',
  component: About,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story();
