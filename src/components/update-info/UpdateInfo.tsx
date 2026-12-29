// src/components/update-info/UpdateInfo.tsx

import styles from './UpdateInfo.module.scss';

interface UpdateInfoProps {
  target: 'gas' | 'ev';
  // 데이터 조회 시각
  fetchedAt: Date;
}

// 주유소, 충전소별 정렬 기준, 출처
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
  // 유효하지 않은 날짜 예외 처리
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
