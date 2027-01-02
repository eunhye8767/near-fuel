// src/hooks/useRefreshLock.ts

import { useLayoutEffect, useState } from 'react';
import { STATIONS_LIFE } from '@/constants/stations';

// 새로고침 제한 시간 ms
const LOCK_TIME = STATIONS_LIFE * 1000;

// 조회 시각 기준 새로고침 제한 여부
export function useRefreshLock(fetchedAt?: string) {
  // 마지막으로 지난 제한 종료 시각 ms
  const [passedAt, setPassedAt] = useState(0);
  // 제한 종료 시각 ms
  const unlockAt = fetchedAt ? Date.parse(fetchedAt) + LOCK_TIME : 0;

  // 화면 표시 전 남은 시간 확인, 제한 종료 시 해제
  useLayoutEffect(() => {
    if (unlockAt === 0) return;

    let timer = 0;

    const checkTime = () => {
      const remaining = unlockAt - Date.now();

      window.clearTimeout(timer);

      if (remaining <= 0) {
        setPassedAt(unlockAt);
        return;
      }

      // setTimeout 최대 지연 시간 초과 방지
      timer = window.setTimeout(checkTime, Math.min(remaining, LOCK_TIME));
    };

    checkTime();
    document.addEventListener('visibilitychange', checkTime);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', checkTime);
    };
  }, [unlockAt]);

  return passedAt < unlockAt;
}
