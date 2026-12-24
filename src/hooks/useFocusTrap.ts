// src/hooks/useFocusTrap.ts

import { useEffect, type RefObject } from 'react';

const FOCUSABLE = [
  'a[href]',
  'button:not(:disabled)',
  'input:not(:disabled)',
  'select:not(:disabled)',
  'textarea:not(:disabled)',
  '[tabindex]',
].join(',');

// 화면에 보이는 요소만, 순서는 문서 순서
function getFocusables(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
  );
}

export function useFocusTrap(
  active: boolean,
  // 포커스 순환 영역
  containerRef: RefObject<HTMLElement | null>,
  // 활성화 시 포커스 대상
  initialFocusRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!active) return;

    const previous = document.activeElement;

    initialFocusRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      const container = containerRef.current;

      if (event.key !== 'Tab' || !container) return;

      const focusables = getFocusables(container);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      const isInside = container.contains(current);

      if (!first) {
        event.preventDefault();
      } else if (event.shiftKey && (current === first || !isInside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !isInside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);

      if (previous instanceof HTMLElement) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [active, containerRef, initialFocusRef]);
}
