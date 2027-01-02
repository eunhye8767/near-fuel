// src/components/remaining-time/RemainingTime.stories.tsx

import preview from '@sb-config/preview';
import RemainingTime from './RemainingTime';

const MINUTE = 60 * 1000;

// 스토리를 표시하는 시점 기준 제한 종료 시각
function getLoader(minutes: number) {
  return () => ({ until: Date.now() + minutes * MINUTE });
}

const meta = preview.meta({
  title: 'Components/RemainingTime',
  component: RemainingTime,
  parameters: {
    layout: 'centered',
    controls: { exclude: ['until', 'onMinutesChange'] },
  },
  args: { until: 0 },
  render: (args, { loaded }) => (
    <RemainingTime {...args} until={loaded.until} />
  ),
});

// 10분
export const Default = meta.story({ loaders: [getLoader(10)] });

// 8분
export const EightMinutes = meta.story({ loaders: [getLoader(8)] });

// 5분
export const FiveMinutes = meta.story({ loaders: [getLoader(5)] });

// 1분
export const OneMinute = meta.story({ loaders: [getLoader(1)] });
