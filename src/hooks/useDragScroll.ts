// src/hooks/useDragScroll.ts

import { useEffect, type RefObject } from 'react';

// 드래그 임계값 px
const DRAG_THRESHOLD = 5;

export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // 활성 포인터 id
    let pointerId: number | null = null;
    let startX = 0;
    let startScrollLeft = 0;
    let isDragging = false;
    let isClickBlocked = false;

    const handlePointerDown = (event: PointerEvent) => {
      // 클릭 방지 초기화
      isClickBlocked = false;

      // 터치, 펜은 브라우저 기본 스크롤
      if (event.pointerType !== 'mouse' || event.button !== 0) return;

      pointerId = event.pointerId;
      startX = event.clientX;
      startScrollLeft = element.scrollLeft;
      isDragging = false;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      // 영역 외부 pointerup 처리
      if (event.buttons === 0) {
        pointerId = null;
        isDragging = false;
        return;
      }

      const distance = event.clientX - startX;

      if (!isDragging && Math.abs(distance) > DRAG_THRESHOLD) {
        isDragging = true;
        // 드래그 시작 시점에 포인터 캡처
        element.setPointerCapture(event.pointerId);
      }

      if (isDragging) element.scrollLeft = startScrollLeft - distance;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      isClickBlocked = isDragging;
      pointerId = null;
      isDragging = false;
    };

    // 드래그 후 클릭 이벤트 방지
    const handleClick = (event: MouseEvent) => {
      if (!isClickBlocked) return;

      isClickBlocked = false;
      event.preventDefault();
      event.stopPropagation();
    };

    // 키 입력 시 클릭 방지 초기화
    const handleKeyDown = () => {
      isClickBlocked = false;
    };

    // 드래그 중 텍스트 선택 방지
    const handleSelectStart = (event: Event) => {
      if (pointerId !== null) event.preventDefault();
    };

    element.addEventListener('pointerdown', handlePointerDown);
    element.addEventListener('pointermove', handlePointerMove);
    element.addEventListener('pointerup', handlePointerUp);
    // 캡처링 단계 클릭 처리
    element.addEventListener('click', handleClick, true);
    element.addEventListener('keydown', handleKeyDown);
    element.addEventListener('selectstart', handleSelectStart);

    return () => {
      element.removeEventListener('pointerdown', handlePointerDown);
      element.removeEventListener('pointermove', handlePointerMove);
      element.removeEventListener('pointerup', handlePointerUp);
      element.removeEventListener('click', handleClick, true);
      element.removeEventListener('keydown', handleKeyDown);
      element.removeEventListener('selectstart', handleSelectStart);
    };
  }, [ref]);
}
