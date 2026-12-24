// src/components/button/TileButton.stories.tsx

import preview from '@sb-config/preview';
import { ICON_NAMES } from '@/components/icon/SvgIcon';
import TileButton from './TileButton';

const meta = preview.meta({
  title: 'Components/TileButton',
  component: TileButton,
  parameters: { layout: 'centered' },
  args: {
    disabled: false,
    icon: 'send-line',
    children: '길찾기',
    href: 'https://map.kakao.com/',
    target: '_blank',
    'aria-label': '○○주유소 길찾기',
  },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

export const Default = meta.story();

// disabled는 button 태그 전용
export const Disabled = meta.story({
  args: { href: undefined, disabled: true },
});

export const Ellipsis = meta.story({
  args: {
    children: '길찾기 안내 시작',
    'aria-label': '○○주유소 길찾기 안내 시작',
  },
});

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
