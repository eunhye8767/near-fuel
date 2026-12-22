// src/app/guide/color/ColorTabs.tsx

'use client';

import GuideTabs from '../_components/GuideTabs';
import useGuideTokens from '../_components/useGuideTokens';
import styles from './page.module.scss';

export default function ColorTabs() {
  const tabs = [
    {
      id: 'primitive',
      label: 'Primitive',
      colors: useGuideTokens('--guide-primitive'),
    },
    {
      id: 'semantic',
      label: 'Semantic',
      colors: useGuideTokens('--guide-semantic'),
    },
  ].map(({ id, label, colors }) => ({
    id,
    label,
    content: Object.entries(colors).map(([name, keys]) => (
      <section key={name} className={styles.section}>
        <h2 className={styles['sub-title']}>{name}</h2>
        <ul className={styles.swatches} data-color={name}>
          {keys.map(([key, value]) => (
            <li key={key} className={styles.swatch}>
              <span className={styles.chip} aria-hidden="true" />
              <strong className={styles.key}>{key}</strong>
              <code className={styles.value}>{value}</code>
            </li>
          ))}
        </ul>
      </section>
    )),
  }));

  return <GuideTabs label="색상 분류" tabs={tabs} />;
}
