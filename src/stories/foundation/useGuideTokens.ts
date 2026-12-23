// src/stories/foundation/useGuideTokens.ts

import { useSyncExternalStore } from 'react';

type Tokens = Record<string, [string, string][]>;

const EMPTY: Tokens = {};

// 토큰 목록 캐시
const cache = new Map<string, Tokens>();

function readList(style: CSSStyleDeclaration, name: string) {
  return style
    .getPropertyValue(name)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

// 출처 stories/foundation/guide.scss
function readTokens(prefix: string): Tokens {
  const style = getComputedStyle(document.documentElement);

  return Object.fromEntries(
    readList(style, prefix).map((name) => [
      name,
      readList(style, `${prefix}-${name}`).map((key): [string, string] => [
        key,
        // 따옴표 제거
        style.getPropertyValue(`${prefix}-${name}-${key}`).trim().slice(1, -1),
      ]),
    ]),
  );
}

// 런타임 변경 없음
const subscribe = () => () => {};

export default function useGuideTokens(prefix: string) {
  const getSnapshot = () => {
    if (!cache.has(prefix)) cache.set(prefix, readTokens(prefix));

    return cache.get(prefix) ?? EMPTY;
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
