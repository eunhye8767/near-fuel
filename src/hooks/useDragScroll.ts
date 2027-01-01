// src/hooks/useDragScroll.ts

import { useEffect, useEffectEvent, type RefObject } from 'react';

// 드래그 임계값 px
const DRAG_THRESHOLD = 5;

export function useDragScroll(
  ref: RefObject<HTMLElement | null>,
  onStart?: () => void,
  // 드래그 시작 시점의 scrollLeft 전달
  onEnd?: (startScrollLeft: number) => void,
) {
  const handleStart = useEffectEvent(() => onStart?.());
  const handleEnd = useEffectEvent((startScrollLeft: number) =>
    onEnd?.(startScrollLeft),
  );

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // 활성 포인터 id
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    // 클릭 거리 확인 대상 여부
    let isPressed = false;
    let isDragging = false;
    let isClickBlocked = false;

    // 드래그 종료 처리
    const finish = () => {
      const isDragged = isDragging;

      pointerId = null;
      isDragging = false;

      if (isDragged) handleEnd(startScrollLeft);
    };

    const handlePointerDown = (event: PointerEvent) => {
      // 클릭 방지 초기화
      isPressed = false;
      isClickBlocked = false;

      // 터치, 펜은 브라우저 기본 스크롤
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      // 가로로 스크롤할 내용 없음 예외 처리
      if (element.scrollWidth <= element.clientWidth) return;

      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      isPressed = true;
      isDragging = false;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      // 영역 외부 pointerup 처리
      if (event.buttons === 0) {
        finish();
        return;
      }

      const distance = event.clientX - startX;

      if (!isDragging && Math.abs(distance) > DRAG_THRESHOLD) {
        isDragging = true;
        isClickBlocked = true;
        startScrollLeft = element.scrollLeft;
        // 드래그 시작 시점에 포인터 캡처
        element.setPointerCapture(event.pointerId);
        handleStart();
      }

      if (isDragging) element.scrollLeft = startScrollLeft - distance;
    };

    const handlePointerEnd = (event: PointerEvent) => {
      if (event.pointerId === pointerId) finish();
    };

    // 드래그 후 클릭 이벤트 방지
    const handleClick = (event: MouseEvent) => {
      const distance = Math.hypot(
        event.clientX - startX,
        event.clientY - startY,
      );
      const isBlocked =
        isClickBlocked || (isPressed && distance > DRAG_THRESHOLD);

      isPressed = false;
      isClickBlocked = false;

      // Enter, 화면 낭독기 클릭 제외
      if (event.detail === 0 || !isBlocked) return;

      event.preventDefault();
      event.stopPropagation();
    };

    // 키 입력 시 클릭 방지 초기화
    const handleKeyDown = () => {
      // 드래그 중 키 입력 제외
      if (!isDragging) isClickBlocked = false;
    };

    // 드래그 중 텍스트 선택 방지
    const handleSelectStart = (event: Event) => {
      if (pointerId !== null) event.preventDefault();
    };

    element.addEventListener('pointerdown', handlePointerDown);
    element.addEventListener('pointermove', handlePointerMove);
    element.addEventListener('pointerup', handlePointerEnd);
    element.addEventListener('pointercancel', handlePointerEnd);
    // 캡처링 단계 클릭 처리
    element.addEventListener('click', handleClick, true);
    element.addEventListener('keydown', handleKeyDown);
    element.addEventListener('selectstart', handleSelectStart);

    return () => {
      element.removeEventListener('pointerdown', handlePointerDown);
      element.removeEventListener('pointermove', handlePointerMove);
      element.removeEventListener('pointerup', handlePointerEnd);
      element.removeEventListener('pointercancel', handlePointerEnd);
      element.removeEventListener('click', handleClick, true);
      element.removeEventListener('keydown', handleKeyDown);
      element.removeEventListener('selectstart', handleSelectStart);
    };
  }, [ref]);
}
