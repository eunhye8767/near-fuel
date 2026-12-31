// src/components/main/hero/Hero.stories.tsx

import preview from '@sb-config/preview';
import Hero from './Hero';

const meta = preview.meta({
  title: 'Components/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story();
