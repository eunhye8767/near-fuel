// src/components/main/about/motion.ts

// 화면 높이 대비 시작 위치 비율
const TRIGGER_RATIO = 0.7;
// 소개 글 완료 전 CONTACT의 화면 높이 대비 시작 위치 비율
const EARLY_TRIGGER_RATIO = 0.4;
// 화면 높이 대비 건너뛰기 위치 비율
const SKIP_RATIO = 0.3;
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

// 소개 글 완료 전 CONTACT의 시작 조건 충족 여부
export function isEarlyTriggerReached(rect: DOMRect) {
  return rect.top <= window.innerHeight * EARLY_TRIGGER_RATIO;
}

// 건너뛰기 조건 충족 여부
export function isSkipReached(rect: DOMRect, skippedRects: DOMRect[] = []) {
  return (
    rect.top <= window.innerHeight * SKIP_RATIO &&
    skippedRects.every(({ bottom }) => rect.top >= bottom)
  );
}

// 진행 중인 전환 취소
export function cancelTransitions(element?: HTMLElement | null) {
  element?.getAnimations({ subtree: true }).forEach((animation) => {
    if (animation instanceof CSSTransition) animation.cancel();
  });
}
