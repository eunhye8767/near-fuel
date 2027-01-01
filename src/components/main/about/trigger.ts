// src/components/main/about/trigger.ts

// 화면 높이 대비 시작 위치 비율
const TRIGGER_RATIO = 0.7;
// 페이지 맨 아래 도달 허용 오차 px
const BOTTOM_TOLERANCE = 1;

// 등장 시작 조건 충족 여부
export function isTriggerReached(rect: DOMRect) {
  const { innerHeight, scrollY } = window;

  return (
    rect.top <= innerHeight * TRIGGER_RATIO ||
    scrollY + innerHeight >=
      document.documentElement.scrollHeight - BOTTOM_TOLERANCE
  );
}
