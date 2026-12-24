// src/hooks/useDirection.ts

import { useState } from 'react';

export type Direction = 'left' | 'right' | null;

export function useDirection(value: number): Direction {
  const [previous, setPrevious] = useState(value);
  const [direction, setDirection] = useState<Direction>(null);

  // 렌더링 중 이전 값 갱신
  if (value !== previous) {
    setPrevious(value);
    setDirection(value > previous ? 'right' : 'left');
  }

  return direction;
}
