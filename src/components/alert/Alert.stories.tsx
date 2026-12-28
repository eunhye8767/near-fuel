// src/components/alert/Alert.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import BoxButton from '@/components/button/BoxButton';
import Alert from './Alert';

// 버튼으로 열기, Controls의 open과 연동
function AlertExample(args: ComponentProps<typeof Alert>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof Alert>>();

  return (
    <>
      <BoxButton variant="secondary" onClick={() => updateArgs({ open: true })}>
        얼럿 열기
      </BoxButton>
      <Alert {...args} onClose={() => updateArgs({ open: false })} />
    </>
  );
}

const meta = preview.meta({
  title: 'Components/Alert',
  component: Alert,
  parameters: { layout: 'centered' },
  args: {
    open: false,
    title: '위치 권한이 꺼져 있습니다.',
    description:
      '브라우저 설정에서 위치 권한을 허용하거나\n주소를 검색해 위치를 정해 주세요.',
    confirmLabel: '주소 검색',
    onClose: () => {},
    onConfirm: () => console.log('주소 검색'),
  },
  argTypes: {
    closeLabel: { control: 'text' },
  },
  render: (args) => AlertExample(args),
});

export const Default = meta.story();

// 바디 스크롤 확인용
export const LongContent = meta.story({
  args: {
    description: Array.from(
      { length: 20 },
      (_, index) =>
        `${index + 1}. 브라우저 설정에서 위치 권한을 허용하거나 주소를 검색해 위치를 정해 주세요.`,
    ).join('\n'),
  },
});
