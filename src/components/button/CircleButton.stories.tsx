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
    as: 'button',
  },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    bordered: { control: 'boolean' },
    refresh: { control: 'boolean' },
    as: { control: 'inline-radio', options: ['button', 'a'] },
    href: { control: 'text' },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
  },
});

// 현재 위치로 이동
export const Default = meta.story();

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
