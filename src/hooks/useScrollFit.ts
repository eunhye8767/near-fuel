// src/hooks/useScrollFit.ts

import { useEffect, useState, type RefObject } from 'react';

export function useScrollFit(
  // 스크롤 영역
  scrollRef: RefObject<HTMLElement | null>,
  // 재측정 의존성 값
  key?: unknown,
) {
  // 콘텐츠 전체 표시 여부
  const [isFit, setIsFit] = useState(false);

  useEffect(() => {
    const scroll = scrollRef.current;
    // Skeleton 루트 요소
    const content = scroll?.firstElementChild;

    if (!scroll || !content) return;

    const resizeObserver = new ResizeObserver(() => {
      setIsFit(scroll.scrollHeight <= scroll.clientHeight);
    });
    // 콘텐츠 변경 시 크기 재측정
    const observe = () => {
      resizeObserver.disconnect();
      resizeObserver.observe(scroll);
      [...content.children].forEach((child) => resizeObserver.observe(child));
    };
    const mutationObserver = new MutationObserver(observe);

    observe();
    mutationObserver.observe(content, { childList: true });

    return () => {
      mutationObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [scrollRef, key]);

  return isFit;
}
