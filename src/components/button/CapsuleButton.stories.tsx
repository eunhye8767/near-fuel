// src/components/button/CapsuleButton.stories.tsx

import preview from '@sb-config/preview';
import CapsuleButton from './CapsuleButton';

// 말줄임 확인용 너비
const ELLIPSIS_WIDTH = '10rem';

const meta = preview.meta({
  title: 'Components/CapsuleButton',
  component: CapsuleButton,
  parameters: { layout: 'centered' },
  args: {
    variant: 'address',
    disabled: false,
    children: '서울 구로구 ○○동',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['address', 'refresh'] },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

// 현재 주소
export const Address = meta.story();

// 이 위치에서 다시 찾기, 클릭 시 아이콘 회전
export const Refresh = meta.story({
  args: { variant: 'refresh', children: '이 위치에서 다시 찾기' },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const Ellipsis = meta.story({
  args: { children: '서울특별시 구로구 디지털로 ○○길 ○○' },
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
