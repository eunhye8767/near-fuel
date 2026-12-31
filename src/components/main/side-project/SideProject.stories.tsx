// src/components/main/side-project/SideProject.stories.tsx

import preview from '@sb-config/preview';
import SideProject from './SideProject';

const meta = preview.meta({
  title: 'Components/SideProject',
  component: SideProject,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story();
