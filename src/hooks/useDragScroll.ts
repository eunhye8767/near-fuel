// src/hooks/useDragScroll.ts

import { useEffect, type RefObject } from 'react';

// 드래그 판정 이동 거리 px
const DRAG_THRESHOLD = 5;

export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // 누른 마우스 포인터, 없으면 null
    let pointerId: number | null = null;
    let startX = 0;
    let startScrollLeft = 0;
    let isDragging = false;
    let isClickBlocked = false;

    const handlePointerDown = (event: PointerEvent) => {
      // 포인터 종류 구분 없이 클릭 무시 해제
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

      // 영역 밖에서 버튼을 놓은 경우
      if (event.buttons === 0) {
        pointerId = null;
        isDragging = false;
        return;
      }

      const distance = event.clientX - startX;

      if (!isDragging && Math.abs(distance) > DRAG_THRESHOLD) {
        isDragging = true;
        // 누를 때 고정하면 클릭 대상이 영역으로 바뀌어 하위 버튼 클릭 누락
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

    // 드래그 후 클릭 1회 무시
    const handleClick = (event: MouseEvent) => {
      if (!isClickBlocked) return;

      isClickBlocked = false;
      event.preventDefault();
      event.stopPropagation();
    };

    // 키 입력 시 클릭 무시 해제
    const handleKeyDown = () => {
      isClickBlocked = false;
    };

    // 누르는 동안 글자 선택 방지
    const handleSelectStart = (event: Event) => {
      if (pointerId !== null) event.preventDefault();
    };

    element.addEventListener('pointerdown', handlePointerDown);
    element.addEventListener('pointermove', handlePointerMove);
    element.addEventListener('pointerup', handlePointerUp);
    // 하위 요소 클릭 처리 전 실행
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
