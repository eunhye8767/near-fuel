// src/components/main/hero/Hero.stories.tsx

import preview from '@sb-config/preview';
import Hero from './Hero';
import styles from './Hero.stories.module.scss';

const meta = preview.meta({
  title: 'Components/Hero',
  component: Hero,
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
