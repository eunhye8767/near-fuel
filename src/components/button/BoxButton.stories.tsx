// src/components/button/BoxButton.stories.tsx

import preview from '@sb-config/preview';
import BoxButton from './BoxButton';

// 말줄임 확인용 너비
const ELLIPSIS_WIDTH = '10rem';

const meta = preview.meta({
  title: 'Components/BoxButton',
  component: BoxButton,
  parameters: { layout: 'centered' },
  args: {
    variant: 'primary',
    size: 'm',
    disabled: false,
    children: '주소 검색',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['m', 's'] },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

// 얼럿 주소 검색
export const Primary = meta.story();

// 얼럿 닫기
export const Secondary = meta.story({
  args: { variant: 'secondary', children: '닫기' },
});

export const Small = meta.story({ args: { size: 's' } });

export const Disabled = meta.story({ args: { disabled: true } });

export const Ellipsis = meta.story({
  args: { children: '도로명 주소로 주변 주유소 위치 검색' },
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
