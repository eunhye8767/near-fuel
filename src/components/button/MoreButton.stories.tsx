// src/components/button/MoreButton.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import MoreButton from './MoreButton';

// 말줄임 확인용 너비
const ELLIPSIS_WIDTH = '10rem';

function MoreButtonExample(args: ComponentProps<typeof MoreButton>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof MoreButton>>();

  return (
    <MoreButton
      {...args}
      onClick={() => updateArgs({ 'aria-expanded': !args['aria-expanded'] })}
    />
  );
}

const meta = preview.meta({
  title: 'Components/MoreButton',
  component: MoreButton,
  parameters: { layout: 'padded' },
  args: {
    disabled: false,
    'aria-expanded': false,
    children: '더보기',
  },
  argTypes: {
    'aria-expanded': { control: 'boolean' },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
  render: (args) => MoreButtonExample(args),
});

// 검색 결과 더보기
export const Default = meta.story();

export const Disabled = meta.story({ args: { disabled: true } });

export const Ellipsis = meta.story({
  args: { children: '검색 결과 주소 목록 전체 더보기' },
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
