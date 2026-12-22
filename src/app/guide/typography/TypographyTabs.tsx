// src/app/guide/typography/TypographyTabs.tsx

'use client';

import GuideTabs from '../_components/GuideTabs';
import useGuideTokens from '../_components/useGuideTokens';
import styles from './page.module.scss';

const SAMPLES = [
  '가나다라마바사아자차카타파하',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  '1234567890',
];

const TABS = [
  { id: 'body', label: '기본' },
  { id: 'title', label: '타이틀' },
];

export default function TypographyTabs() {
  const scale = useGuideTokens('--guide-typo');

  const tabs = TABS.map(({ id, label }) => ({
    id,
    label,
    content: (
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
    ),
  }));

  return <GuideTabs label="타이포그래피 분류" tabs={tabs} />;
}
