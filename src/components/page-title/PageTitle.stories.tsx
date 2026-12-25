// src/components/page-title/PageTitle.stories.tsx

import type { ComponentProps } from 'react';
import { useArgs } from 'storybook/preview-api';
import preview from '@sb-config/preview';
import PageTitle from './PageTitle';

type PageTitleProps = ComponentProps<typeof PageTitle>;

// 반경 선택과 Controls의 radius 연동
function PageTitleExample(args: PageTitleProps) {
  const [, updateArgs] = useArgs<PageTitleProps>();

  return (
    <PageTitle
      {...args}
      onRadiusChange={(radius) =>
        updateArgs({ radius: radius as PageTitleProps['radius'] })
      }
    />
  );
}

const meta = preview.meta({
  title: 'Components/PageTitle',
  component: PageTitle,
  parameters: { layout: 'centered' },
  args: {
    area: 'my',
    target: 'gas',
    radius: '3',
    onRadiusChange: () => {},
  },
  render: (args) => PageTitleExample(args),
});

// 주유소 내 주변
export const Default = meta.story();

// 충전소 내 주변
export const Ev = meta.story({ args: { target: 'ev' } });

// 주유소 이 주변
export const ThisArea = meta.story({ args: { area: 'this' } });
