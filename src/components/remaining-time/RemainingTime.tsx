// src/components/remaining-time/RemainingTime.tsx

'use client';

import { useEffectEvent, useLayoutEffect, useState } from 'react';
import { STATIONS_LIFE } from '@/constants/stations';
import styles from './RemainingTime.module.scss';

interface RemainingTimeProps {
  // 제한 종료 시각 ms
  until: number;
  // 분 단위 값 변경 콜백
  onMinutesChange?: (minutes: number) => void;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
// 전체 시간 ms
const TOTAL_TIME = STATIONS_LIFE * SECOND;
// viewBox 기준 원 크기
const SIZE = 48;
const STROKE_WIDTH = 2;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const LENGTH = 2 * Math.PI * RADIUS;
const CIRCLE = Object.freeze({
  cx: SIZE / 2,
  cy: SIZE / 2,
  r: RADIUS,
  strokeWidth: STROKE_WIDTH,
});

// 분 단위 올림
function getMinutes(time: number) {
  return Math.ceil(time / MINUTE);
}

export default function RemainingTime({
  until,
  onMinutesChange,
}: RemainingTimeProps) {
  // 남은 시간 ms
  const [remaining, setRemaining] = useState<number | null>(null);
  const changeMinutes = useEffectEvent((minutes: number) =>
    onMinutesChange?.(minutes),
  );

  // 화면 표시 전 남은 시간 계산, 1초마다 갱신
  useLayoutEffect(() => {
    let timer = 0;
    let minutes = 0;

    const update = () => {
      const time = until - Date.now();

      window.clearTimeout(timer);

      if (time <= 0) return;

      // 기기 시각이 늦을 때 전체 시간 초과 방지
      const nextRemaining = Math.min(time, TOTAL_TIME);
      const nextMinutes = getMinutes(nextRemaining);

      setRemaining(nextRemaining);

      if (minutes !== nextMinutes) {
        minutes = nextMinutes;
        changeMinutes(minutes);
      }

      // 초 단위 값이 바뀌는 시점에 실행
      timer = window.setTimeout(update, time % SECOND || SECOND);
    };

    update();
    document.addEventListener('visibilitychange', update);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [until]);

  if (remaining === null) return null;

  return (
    <span className={styles.remainingtime}>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        aria-hidden="true"
        className={styles.gauge}
      >
        <circle {...CIRCLE} className={styles.track} />
        <circle
          {...CIRCLE}
          strokeDasharray={`${(LENGTH * remaining) / TOTAL_TIME} ${LENGTH}`}
          className={styles.progress}
        />
      </svg>
      <span className={styles.text}>{`${getMinutes(remaining)}분`}</span>
    </span>
  );
}
