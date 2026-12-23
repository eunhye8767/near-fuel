// src/components/button/Button.stories.tsx

import preview from '../../../.storybook/preview';
import { ICON_NAMES } from '@/stories/iconNames';
import Button from './Button';
import storyStyles from './Button.stories.module.scss';

// 말줄임 확인용 너비
const ELLIPSIS_WIDTH = '10rem';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  args: { disabled: false, children: '닫기' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'primary'] },
    icon: { control: 'select', options: ICON_NAMES },
    iconPosition: { control: 'inline-radio', options: ['left', 'right'] },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

export const Default = meta.story();

export const Primary = meta.story({
  args: { variant: 'primary', children: '주소 검색' },
});

export const IconLeft = meta.story({
  args: { icon: 'search-line', children: '주소 검색' },
});

export const IconRight = meta.story({
  args: {
    icon: 'chevron-down-line',
    iconPosition: 'right',
    children: '더보기',
  },
});

// 누름 시 크기 0.98, 스토리 전용 클래스
export const More = meta.story({
  args: {
    icon: 'chevron-down-line',
    iconPosition: 'right',
    children: '더보기',
    className: storyStyles.more,
  },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const Ellipsis = meta.story({
  args: {
    icon: 'chevron-down-line',
    iconPosition: 'right',
    children: '검색 결과 주소 목록 전체 더보기',
  },
  decorators: [
    (Story) => (
      <div style={{ width: ELLIPSIS_WIDTH }}>
        <Story />
      </div>
    ),
  ],
});

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
