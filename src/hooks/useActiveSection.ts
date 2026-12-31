// src/hooks/useActiveSection.ts

import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react';

// 페이지 맨 아래 도달 허용 오차 px
const BOTTOM_TOLERANCE = 1;
// 이동 종료 확인 대기 시간 ms
const MOVE_END_DELAY = 100;

export function useActiveSection(
  // 현재 위치 확인 대상 section id 목록
  ids: readonly string[],
) {
  // 현재 section id
  const [activeId, setActiveId] = useState<string | null>(null);
  // 메뉴 클릭 후 이동 중 여부
  const isMovingRef = useRef(false);
  // 이동 종료 확인 타이머
  const moveTimerRef = useRef<number | undefined>(undefined);

  // 이동 종료 확인 타이머 재시작
  const restartMoveTimer = useCallback(() => {
    window.clearTimeout(moveTimerRef.current);
    moveTimerRef.current = window.setTimeout(() => {
      isMovingRef.current = false;
    }, MOVE_END_DELAY);
  }, []);

  // 현재 section 확인
  const detect = useEffectEvent(() => {
    const lastId = ids.at(-1);
    const lastSection = lastId ? document.getElementById(lastId) : null;
    const scrollBottom = window.scrollY + window.innerHeight;

    // 페이지 맨 아래 도달 시 마지막 section
    if (
      lastSection &&
      scrollBottom >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE
    ) {
      setActiveId(lastSection.id);
      return;
    }

    // 화면 세로 가운데 위치
    const center = window.innerHeight / 2;
    const currentId = ids.find((id) => {
      const section = document.getElementById(id);

      if (!section) return false;

      const { top, bottom } = section.getBoundingClientRect();

      return top <= center && bottom > center;
    });

    setActiveId(currentId ?? null);
  });

  useEffect(() => {
    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 다음 프레임에 현재 section 확인 예약, 프레임마다 한 번
    const scheduleDetect = () => {
      if (isMovingRef.current || frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!isMovingRef.current) detect();
      });
    };
    // 이동 중 스크롤 시 이동 종료 확인 타이머 재시작
    const handleScroll = () => {
      if (isMovingRef.current) {
        restartMoveTimer();
        return;
      }

      scheduleDetect();
    };

    scheduleDetect();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleDetect);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleDetect);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(moveTimerRef.current);
    };
  }, [restartMoveTimer]);

  // 현재 section id 지정, 이동 종료까지 현재 section 확인 중지
  const selectId = (id: string | null) => {
    setActiveId(id);
    isMovingRef.current = true;
    restartMoveTimer();
  };

  return [activeId, selectId] as const;
}
