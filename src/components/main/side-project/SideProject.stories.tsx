// src/components/main/side-project/SideProject.stories.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import preview from '@sb-config/preview';
import Archive from '@/components/main/archive/Archive';
import { availabilityQuery } from '@/components/main/contact/availability';
import Contact from '@/components/main/contact/Contact';
import SideProject from './SideProject';

// Contact의 보낼 수 있는 조회 결과를 미리 지정한 QueryClient
const availableClient = new QueryClient({
  defaultOptions: { queries: { gcTime: Infinity } },
});

availableClient.setQueryData(availabilityQuery.queryKey, {
  isAvailable: true,
});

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

export const Default = meta.story({
  decorators: [
    (Story) => (
      <QueryClientProvider client={availableClient}>
        <Story />
      </QueryClientProvider>
    ),
  ],
});
