// src/components/main/side-project/SideProject.stories.tsx

import preview from '@sb-config/preview';
import Archive from '@/components/main/archive/Archive';
import Contact from '@/components/main/contact/Contact';
import SideProject from './SideProject';

const meta = preview.meta({
  title: 'Components/SideProject',
  component: SideProject,
  parameters: {
    layout: 'fullscreen',
    controls: { exclude: ['children'] },
  },
  args: {
    children: (
      <>
        <Archive />
        <Contact />
      </>
    ),
  },
});

export const Default = meta.story();
