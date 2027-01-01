// src/components/main/contact/Contact.stories.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import preview from '@sb-config/preview';
import { availabilityQuery } from './availability';
import Contact from './Contact';

// 조회 결과를 미리 지정한 QueryClient 생성
function createClient(isAvailable: boolean) {
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity } },
  });

  client.setQueryData(availabilityQuery.queryKey, { isAvailable });

  return client;
}

const availableClient = createClient(true);
const unavailableClient = createClient(false);

const meta = preview.meta({
  title: 'Components/Contact',
  component: Contact,
  parameters: { layout: 'fullscreen' },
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

// 하루 전송 한도를 모두 사용한 상태
export const Unavailable = meta.story({
  decorators: [
    (Story) => (
      <QueryClientProvider client={unavailableClient}>
        <Story />
      </QueryClientProvider>
    ),
  ],
});
