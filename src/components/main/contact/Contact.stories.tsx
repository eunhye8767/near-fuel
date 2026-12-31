// src/components/main/contact/Contact.stories.tsx

import preview from '@sb-config/preview';
import Contact from './Contact';

const meta = preview.meta({
  title: 'Components/Contact',
  component: Contact,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story();
