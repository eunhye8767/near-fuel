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
    as: 'a',
    href: 'https://map.kakao.com/',
    target: '_blank',
    'aria-label': '○○주유소 길찾기',
  },
  argTypes: {
    as: { control: 'inline-radio', options: ['button', 'a'] },
    href: { control: 'text' },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

// 길찾기
export const Default = meta.story();

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
