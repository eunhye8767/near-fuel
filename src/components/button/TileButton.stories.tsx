// src/components/button/TileButton.stories.tsx

import preview from '@sb-config/preview';
import TileButton from './TileButton';

const meta = preview.meta({
  title: 'Components/TileButton',
  component: TileButton,
  parameters: { layout: 'centered' },
  args: {
    disabled: false,
    children: '길찾기',
    href: 'https://map.kakao.com/',
    target: '_blank',
    'aria-label': '○○주유소 길찾기',
  },
  argTypes: {
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

// 길찾기
export const Default = meta.story();

// disabled는 button 태그 전용
export const Disabled = meta.story({
  args: { href: undefined, disabled: true },
});

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
