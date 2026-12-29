// src/hooks/useEscapeKey.ts

import { useEffect, useEffectEvent } from 'react';

export function useEscapeKey(active: boolean, onEscape: () => void) {
  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    // 한글 조합 중 Esc 입력 제외
    if (event.key === 'Escape' && !event.isComposing) onEscape();
  });

  useEffect(() => {
    if (!active) return;

    const listener = (event: KeyboardEvent) => handleKeyDown(event);

    document.addEventListener('keydown', listener);

    return () => document.removeEventListener('keydown', listener);
  }, [active]);
}
