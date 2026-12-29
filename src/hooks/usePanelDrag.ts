// src/hooks/usePanelDrag.ts

import { useEffect, useEffectEvent, useState, type RefObject } from 'react';

// 끌기 판정 이동 거리 px
const DRAG_THRESHOLD = 5;
// 상태 변경 이동 거리, 패널 너비 대비 비율
const CHANGE_RATIO = 0.1;

interface PanelDragOptions {
  // 이동하는 패널
  panelRef: RefObject<HTMLElement | null>;
  // 끌기 시작 버튼
  handleRef: RefObject<HTMLElement | null>;
  // 현재 닫힘 여부
  isClosed: boolean;
  onClosedChange: (isClosed: boolean) => void;
}

export function usePanelDrag({
  panelRef,
  handleRef,
  isClosed,
  onClosedChange,
}: PanelDragOptions) {
  // 끄는 중의 패널 위치 px, 끌기 중이 아니면 null
  const [offset, setOffset] = useState<number | null>(null);

  // 패널 너비의 1/10 이상 이동 시 반대 상태, 미만이면 원래 상태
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

    // 누른 포인터, 없으면 null
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    // 끌기 판정 전은 null
    let startLeft: number | null = null;
    let width = 0;
    let lastLeft = 0;
    let isClickBlocked = false;

    const finish = () => {
      pointerId = null;
      startLeft = null;
    };

    // 놓은 위치로 상태 변경
    const release = () => {
      if (startLeft !== null) changeClosed(lastLeft - startLeft, width);

      finish();
    };

    // 원래 상태로 복귀
    const cancel = () => {
      if (startLeft !== null) setOffset(null);

      finish();
    };

    const handlePointerDown = (event: PointerEvent) => {
      // 포인터 종류 구분 없이 클릭 무시 해제
      isClickBlocked = false;

      if (!event.isPrimary || event.button !== 0) return;

      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startLeft = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      // 화면 밖에서 버튼을 놓은 경우
      if (event.buttons === 0) {
        release();
        return;
      }

      const distanceX = event.clientX - startX;
      const distanceY = event.clientY - startY;

      if (startLeft === null) {
        if (Math.hypot(distanceX, distanceY) < DRAG_THRESHOLD) return;

        // 세로 이동은 끌기 처리 종료
        if (Math.abs(distanceX) <= Math.abs(distanceY)) {
          finish();
          return;
        }

        isClickBlocked = true;
        width = panel.offsetWidth;
        startLeft = panel.offsetLeft;
        handle.setPointerCapture(event.pointerId);
      }

      // 패널 너비만큼 왼쪽부터 0까지
      lastLeft = Math.min(Math.max(startLeft + distanceX, width * -1), 0);
      setOffset(lastLeft);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerId === pointerId) release();
    };

    const handlePointerCancel = (event: PointerEvent) => {
      if (event.pointerId === pointerId) cancel();
    };

    // 끌기 후 클릭 1회 무시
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

    handle.addEventListener('pointerdown', handlePointerDown);
    // 버튼 밖으로 빠르게 벗어난 이동 포함
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('pointercancel', handlePointerCancel);
    // 버튼 클릭 처리 전 실행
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
