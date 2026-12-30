// src/stories/placeholder/Placeholder.tsx

import styles from './Placeholder.module.scss';

export interface PlaceholderItem {
  // 컴포넌트 이름
  name: string;
  detail: string;
  note?: string;
}

export default function Placeholder({ name, detail, note }: PlaceholderItem) {
  return (
    <article className={styles.placeholder}>
      <h2 className={styles.name}>{name}</h2>
      <dl className={styles.info}>
        <div className={styles.row}>
          <dt className={styles.term}>상세</dt>
          <dd className={styles.desc}>{detail}</dd>
        </div>
        {note && (
          <div className={styles.row}>
            <dt className={styles.term}>비고</dt>
            <dd className={styles.desc}>{note}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}
