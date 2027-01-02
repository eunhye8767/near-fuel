// src/components/station-item/StationItem.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import StationItem from './StationItem';
import styles from './StationItem.stories.module.scss';

// 카드 클릭과 Controls의 selected 연동
function StationItemExample(args: ComponentProps<typeof StationItem>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof StationItem>>();

  return (
    <StationItem
      {...args}
      onSelect={() => updateArgs({ selected: !args.selected })}
    />
  );
}

const meta = preview.meta({
  title: 'Components/StationItem',
  component: StationItem,
  parameters: { layout: 'centered' },
  args: {
    target: 'gas',
    name: '한빛주유소',
    distance: 0.5,
    address: '서울 구로구 디지털로 127',
    value: 1650,
    href: 'https://map.kakao.com/',
    selected: false,
    loading: false,
    onSelect: () => {},
  },
  argTypes: {
    target: { control: 'inline-radio', options: ['gas', 'ev'] },
  },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
  render: (args) => StationItemExample(args),
});

export const Default = meta.story();

// 이름, 주소 말줄임 확인용
export const Ellipsis = meta.story({
  args: {
    name: '한빛에너지 직영 디지털대로 셀프주유소',
    address: '서울특별시 구로구 디지털로34길 127 한빛빌딩',
  },
});

// 거리 정보 없음
export const NoDistance = meta.story({ args: { distance: undefined } });

// 주소 정보 없음
export const NoAddress = meta.story({ args: { address: undefined } });
