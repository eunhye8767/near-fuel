// src/components/select/Select.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import Select from './Select';
import styles from './Select.stories.module.scss';

// 항목 선택과 Controls의 value 연동
function SelectExample(args: ComponentProps<typeof Select>) {
  const [, updateArgs] = useArgs<ComponentProps<typeof Select>>();

  return <Select {...args} onChange={(value) => updateArgs({ value })} />;
}

const meta = preview.meta({
  title: 'Components/Select',
  component: Select,
  parameters: { layout: 'centered' },
  args: {
    label: '반경',
    options: [
      { value: '1', label: '1km' },
      { value: '2', label: '2km' },
      { value: '3', label: '3km' },
    ],
    value: '3',
    onChange: () => {},
  },
  render: (args) => <div className={styles.title}>{SelectExample(args)}</div>,
});

export const Default = meta.story();
