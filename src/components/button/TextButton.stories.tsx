// src/components/button/TextButton.stories.tsx

import preview from '@sb-config/preview';
import { ICON_NAMES } from '@/components/icon/SvgIcon';
import TextButton from './TextButton';

// 말줄임 확인용 너비
const ELLIPSIS_WIDTH = '10rem';

const meta = preview.meta({
  title: 'Components/TextButton',
  component: TextButton,
  parameters: { layout: 'centered' },
  args: {
    disabled: false,
    icon: 'my-location-line',
    children: '현재 위치로 찾기',
  },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

export const Default = meta.story();

export const Disabled = meta.story({ args: { disabled: true } });

export const Ellipsis = meta.story({
  args: { children: '현재 위치로 주변 주유소 다시 찾기' },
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
