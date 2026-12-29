// src/components/my-location/MyLocation.tsx

import type { CSSProperties } from 'react';
import styles from './MyLocation.module.scss';

interface MyLocationProps {
  // 북쪽 기준 방위각
  heading?: number;
}

const LABEL = '내 위치';

export default function MyLocation({ heading }: MyLocationProps) {
  return (
    <div
      role="img"
      aria-label={LABEL}
      className={styles.mylocation}
      style={
        heading === undefined
          ? undefined
          : ({
              '--mylocation-heading-rotate': `${heading}deg`,
            } as CSSProperties)
      }
    >
      <span className={styles.halo} />
      {heading !== undefined && (
        <svg className={styles.heading} viewBox="0 0 40 40">
          <path d="M20 20L11 3A19 19 0 0 1 29 3Z" />
        </svg>
      )}
      <span className={styles.dot} />
    </div>
  );
}
