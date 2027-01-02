// src/components/update-info/UpdateInfo.stories.tsx

import preview from '@sb-config/preview';
import UpdateInfo from './UpdateInfo';

const meta = preview.meta({
  title: 'Components/UpdateInfo',
  component: UpdateInfo,
  parameters: { layout: 'centered' },
  args: {
    target: 'gas',
    fetchedAt: new Date('2026-12-25T09:05:00+09:00'),
  },
  argTypes: {
    target: { control: 'inline-radio', options: ['gas', 'ev'] },
    fetchedAt: { control: 'date' },
  },
  // date 컨트롤 timestamp 값 Date 변환
  render: (args) => (
    <UpdateInfo
      {...args}
      fetchedAt={args.fetchedAt && new Date(args.fetchedAt)}
    />
  ),
});

// 주유소
export const Default = meta.story();
