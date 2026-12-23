// src/stories/foundation/typography/Typography.stories.tsx

import preview from '../../../../.storybook/preview';
import '@/stories/foundation/guide.scss';
import useGuideTokens from '@/stories/foundation/useGuideTokens';
import styles from './Typography.module.scss';

const SAMPLES = [
  '가나다라마바사아자차카타파하',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  '1234567890',
];

function TypoList({ id }: { id: string }) {
  const scale = useGuideTokens('--guide-typo');

  return (
    <ul data-typo={id}>
      {/* 큰 크기부터 노출 */}
      {[...(scale[id] ?? [])].reverse().map(([size]) => (
        <li key={size} className={styles.item}>
          <p className={styles.label}>
            <code>{`typo.${id}('${size}')`}</code>
          </p>
          <div className={styles.sample}>
            {SAMPLES.map((sample) => (
              <p key={sample}>{sample}</p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function WeightList() {
  const scale = useGuideTokens('--guide-typo');

  return (
    <ul>
      {(scale.weight ?? []).map(([weight]) => (
        <li key={weight} className={styles.item}>
          <p className={styles.label}>
            <code>{`typo.body('m', '${weight}')`}</code>
          </p>
          <div className={styles.sample} data-weight={weight}>
            {SAMPLES.map((sample) => (
              <p key={sample}>{sample}</p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

const meta = preview.meta({
  title: 'Foundation/Typography',
});

export const Body = meta.story({
  render: () => <TypoList id="body" />,
});

export const Title = meta.story({
  render: () => <TypoList id="title" />,
});

export const Weight = meta.story({
  render: () => <WeightList />,
});
