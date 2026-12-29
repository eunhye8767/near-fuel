// src/hooks/usePanelDrag.ts

import { useEffect, useEffectEvent, useState, type RefObject } from 'react';

// 드래그 임계값 px
const DRAG_THRESHOLD = 5;
// 패널 너비 대비 토글 임계값 비율
const CHANGE_RATIO = 0.1;

interface PanelDragOptions {
  // 드래그 대상 패널
  panelRef: RefObject<HTMLElement | null>;
  // 드래그 핸들
  handleRef: RefObject<HTMLElement | null>;
  // 패널 닫힘 여부
  isClosed: boolean;
  onClosedChange: (isClosed: boolean) => void;
}

export function usePanelDrag({
  panelRef,
  handleRef,
  isClosed,
  onClosedChange,
}: PanelDragOptions) {
  // 드래그 중 패널 위치 px
  const [offset, setOffset] = useState<number | null>(null);

  // 임계값 이상 드래그 시 패널 토글
  const changeClosed = useEffectEvent((distance: number, width: number) => {
    const threshold = width * CHANGE_RATIO;
    const isChanged = isClosed
      ? distance >= threshold
      : distance <= threshold * -1;

    setOffset(null);

    if (isChanged) onClosedChange(!isClosed);
  });

  useEffect(() => {
    const panel = panelRef.current;
    const handle = handleRef.current;

    if (!panel || !handle) return;

    // 활성 포인터 id
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    // 드래그 시작 위치 px
    let startLeft: number | null = null;
    let width = 0;
    let lastLeft = 0;
    let isClickBlocked = false;

    const finish = () => {
      pointerId = null;
      startLeft = null;
    };

    // 드래그 종료 처리
    const release = () => {
      if (startLeft !== null) changeClosed(lastLeft - startLeft, width);

      finish();
    };

    // 드래그 취소 처리
    const cancel = () => {
      if (startLeft !== null) setOffset(null);

      finish();
    };

    const handlePointerDown = (event: PointerEvent) => {
      // 클릭 방지 초기화
      isClickBlocked = false;

      if (!event.isPrimary || event.button !== 0) return;

      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startLeft = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      // 화면 외부 pointerup 처리
      if (event.buttons === 0) {
        release();
        return;
      }

      const distanceX = event.clientX - startX;
      const distanceY = event.clientY - startY;

      if (startLeft === null) {
        if (Math.hypot(distanceX, distanceY) < DRAG_THRESHOLD) return;

        // 세로 드래그 제외
        if (Math.abs(distanceX) <= Math.abs(distanceY)) {
          finish();
          return;
        }

        isClickBlocked = true;
        width = panel.offsetWidth;
        startLeft = panel.offsetLeft;
        handle.setPointerCapture(event.pointerId);
      }

      // 패널 이동 범위 제한
      lastLeft = Math.min(Math.max(startLeft + distanceX, width * -1), 0);
      setOffset(lastLeft);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerId === pointerId) release();
    };

    const handlePointerCancel = (event: PointerEvent) => {
      if (event.pointerId === pointerId) cancel();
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

    handle.addEventListener('pointerdown', handlePointerDown);
    // 버튼 외부 포인터 이동 처리
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('pointercancel', handlePointerCancel);
    // 캡처링 단계 클릭 처리
    handle.addEventListener('click', handleClick, true);
    handle.addEventListener('keydown', handleKeyDown);

    return () => {
      handle.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('pointercancel', handlePointerCancel);
      handle.removeEventListener('click', handleClick, true);
      handle.removeEventListener('keydown', handleKeyDown);
    };
  }, [panelRef, handleRef]);

  return { offset };
}
