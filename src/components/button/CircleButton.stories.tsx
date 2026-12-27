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
    refresh: false,
    icon: 'my-location-line',
    'aria-label': '현재 위치로 이동',
  },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    bordered: { control: 'boolean' },
    refresh: { control: 'boolean' },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
  },
});

// 현재 위치로 이동
export const Location = meta.story();

// 새로고침, 클릭 시 아이콘 회전
export const Refresh = meta.story({
  args: {
    bordered: true,
    refresh: true,
    icon: 'refresh-line',
    'aria-label': '새로고침',
  },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
