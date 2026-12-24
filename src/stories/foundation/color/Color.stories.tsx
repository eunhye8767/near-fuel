// src/stories/foundation/color/Color.stories.tsx

import type { CSSProperties } from 'react';
import preview from '@sb-config/preview';
import '@/stories/foundation/guide.scss';
import useGuideTokens from '@/stories/foundation/useGuideTokens';
import styles from './Color.module.scss';

function ColorList({ prefix }: { prefix: string }) {
  const colors = useGuideTokens(prefix);

  return (
    <div className={styles.sections}>
      {Object.entries(colors).map(([name, keys]) => (
        <section key={name} className={styles.section}>
          <h2 className={styles['sub-title']}>{name}</h2>
          <ul className={styles.swatches}>
            {keys.map(([key, value]) => (
              <li key={key} className={styles.swatch}>
                <span
                  className={styles.chip}
                  style={{ '--guide-chip-color': value } as CSSProperties}
                  aria-hidden="true"
                />
                <strong className={styles.key}>{key}</strong>
                <code className={styles.value}>{value}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const meta = preview.meta({
  title: 'Foundation/Color',
});

export const Primitive = meta.story({
  render: () => <ColorList prefix="--guide-primitive" />,
});

export const Semantic = meta.story({
  render: () => <ColorList prefix="--guide-semantic" />,
});
