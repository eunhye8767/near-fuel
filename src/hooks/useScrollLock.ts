// src/hooks/useScrollLock.ts

import { useEffect } from 'react';

const LOCK_CLASS = 'scroll-lock';

// 동시에 열린 모달 수
let lockCount = 0;
let savedScrollY = 0;

function lockScroll() {
  lockCount += 1;
  if (lockCount > 1) return;

  const { body, documentElement: root } = document;
  // 화면 밀림 보정용 스크롤바 폭
  const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);

  savedScrollY = window.scrollY;
  root.style.setProperty('--scroll-y', `${savedScrollY}px`);
  root.style.setProperty('--scrollbar-w', `${scrollbarWidth}px`);
  body.classList.add(LOCK_CLASS);
}

function unlockScroll() {
  lockCount -= 1;
  if (lockCount > 0) return;

  const { body, documentElement: root } = document;

  body.classList.remove(LOCK_CLASS);
  root.style.removeProperty('--scroll-y');
  root.style.removeProperty('--scrollbar-w');
  // 고정 해제 후 기존 스크롤 위치 복원
  window.scrollTo(0, savedScrollY);
}

export function useScrollLock(open: boolean) {
  useEffect(() => {
    if (!open) return;

    lockScroll();

    return () => unlockScroll();
  }, [open]);
}
