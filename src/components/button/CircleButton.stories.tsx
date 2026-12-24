// src/components/button/CircleButton.stories.tsx

import preview from '@sb-config/preview';
import { ICON_NAMES } from '@/components/icon/SvgIcon';
import CircleButton from './CircleButton';

const meta = preview.meta({
  title: 'Components/CircleButton',
  component: CircleButton,
  parameters: { layout: 'centered' },
  args: {
    disabled: false,
    bordered: false,
    spinOnClick: false,
    icon: 'my-location-line',
    'aria-label': '현재 위치로 이동',
  },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
  },
});

// 현재 위치로 이동
export const Default = meta.story();

// 가격 새로고침, 클릭 시 아이콘 회전
export const Refresh = meta.story({
  args: {
    bordered: true,
    icon: 'refresh-line',
    'aria-label': '가격 새로고침',
    spinOnClick: true,
  },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
