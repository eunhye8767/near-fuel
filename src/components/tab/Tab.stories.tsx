// src/components/tab/Tab.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import Tab from './Tab';
import styles from './Tab.stories.module.scss';

// 탭 선택과 Controls의 value 연동, 패널에 선택한 탭 이름 표시
function TabExample(args: ComponentProps<typeof Tab>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof Tab>>();
  const selected = args.items.find((item) => item.value === args.value);

  return (
    <Tab {...args} onChange={(value) => updateArgs({ value })}>
      {selected?.label}
    </Tab>
  );
}

const meta = preview.meta({
  title: 'Components/Tab',
  component: Tab,
  parameters: { layout: 'centered' },
  args: {
    items: [
      { value: 'gas', label: '주유소' },
      { value: 'ev', label: '전기' },
    ],
    value: 'gas',
    'aria-label': '찾을 곳',
    onChange: () => {},
    children: null,
  },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
  render: (args) => TabExample(args),
});

export const Default = meta.story();

// 탭 개수별 캡슐 너비 확인용
export const ThreeItems = meta.story({
  args: {
    items: [
      { value: 'first', label: '탭 1' },
      { value: 'second', label: '탭 2' },
      { value: 'third', label: '탭 3' },
    ],
    value: 'first',
  },
});
