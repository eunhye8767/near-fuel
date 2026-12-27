// src/components/update-info/UpdateInfo.tsx

import styles from './UpdateInfo.module.scss';

interface UpdateInfoProps {
  target: 'gas' | 'ev';
  // 데이터를 받아온 시각
  fetchedAt: Date;
}

// target별 정렬 문구, 출처
const TARGETS = Object.freeze({
  gas: { sort: '최저가순', source: '오피넷' },
  ev: { sort: '가까운순', source: '한국환경공단' },
});

// 서울 기준 2자리 시, 분
const TIME_FORMAT = new Intl.DateTimeFormat('ko-KR', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'Asia/Seoul',
});

export default function UpdateInfo({ target, fetchedAt }: UpdateInfoProps) {
  // 잘못된 시각 toISOString 오류 방지
  if (Number.isNaN(fetchedAt.getTime())) return null;

  const { sort, source } = TARGETS[target];

  return (
    <div className={styles.updateinfo}>
      <h2 className={styles.sort}>{sort}</h2>
      <ul className={styles.meta} role="list">
        <li>
          <span className={styles.text}>
            <time dateTime={fetchedAt.toISOString()}>
              {TIME_FORMAT.format(fetchedAt)}
            </time>{' '}
            기준
          </span>
        </li>
        <li>
          <span className={styles.text}>출처 {source}</span>
        </li>
      </ul>
    </div>
  );
}
