// src/components/main/side-project/motion.ts

// 전체 스크롤 거리
const TOTAL_DISTANCE = 310;
// 화면 전환별 시작 거리와 끝 거리
const TRANSITION_RANGES = Object.freeze([
  { start: 40, end: 140 },
  { start: 170, end: 270 },
]);
// 단계별 클릭 시 이동 위치 거리
const STEP_DISTANCES = Object.freeze([35, 155, 275]);
// 단계 도착으로 판단하는 전환 비율
const REACHED_RATIO = 0.99;
// 단계 표시가 바뀌기 시작하는 전환 비율
const STEP_START_RATIO = 0.7;
// 덮이는 화면의 밝기 변경이 끝나는 전환 비율
const DIM_END_RATIO = 0.4;
// 루트 글자 크기 대비 선 조각 너비 비율
const DASH_WIDTH_RATIO = 0.5;
// label 아래 글자 가리기의 시작 높이와 끝 높이 rem
const FADE_HEIGHT = Object.freeze({ start: 1, end: 4.5 });
// 글자 가리기 높이 변경이 끝나는 이동 거리 px
const FADE_DISTANCE = 28;

// 고정 계산에 쓰는 길이 px
export type PinValues = {
  // 전체 스크롤 거리
  length: number;
  // 감속 거리
  ease: number;
  // 고정 위치
  top: number;
  // 고정 영역 높이
  height: number;
};

// 감속 값
export type EaseValues = {
  // 고정 영역과 다음 영역의 이동 거리 px
  shift: number;
  // label 이동 거리 px
  labelShift: number;
  // 글자 가리기 높이 rem
  fadeHeight: number;
};

// 폰 화면 값
export type ScreenValues = {
  // 화면 이동 비율
  shift: number;
  // 어두운 비율
  dim: number;
};

// 클릭한 단계로의 전환 정보
export type StepTransition = {
  // 시작 진행값
  startProgress: number;
  // 시작 폰 화면 값 목록
  startScreens: ScreenValues[];
  // 클릭한 단계 순서
  to: number;
  // 시작 시각 ms
  startTime: number;
};

// 0과 1 사이로 제한
function clampRatio(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

// 시작과 끝이 느린 비율로 변환
function easeInOut(ratio: number) {
  return ratio * ratio * (3 - 2 * ratio);
}

// 끝이 느린 비율로 변환
export function easeOut(ratio: number) {
  return 1 - (1 - ratio) ** 3;
}

// 고정 계산에 쓰는 길이 조회
export function getPinValues(section: HTMLElement): PinValues {
  const style = getComputedStyle(section);
  const [length, ease, top, height] = [
    '--sideproject-scroll-length',
    '--sideproject-ease-length',
    '--sideproject-pin-top',
    '--sideproject-pin-height',
  ].map((name) => parseFloat(style.getPropertyValue(name)));

  return { length, ease, top, height };
}

// 고정 시작 기준 스크롤 거리와 전체 스크롤 거리 px
export function getScroll(
  section: HTMLElement,
  { length, top, height }: PinValues,
) {
  const { bottom } = section.getBoundingClientRect();

  return { length, moved: length - (bottom - top - height) };
}

// 고정이 풀린 뒤 페이지 끝까지 남는 스크롤 거리 px
function getScrollRoom(section: HTMLElement, pinRest: number) {
  const { bottom } = (section.parentElement ?? section).getBoundingClientRect();

  return Math.max(bottom - window.innerHeight - pinRest, 0);
}

// 고정이 풀리는 구간의 이동 거리 px
function getEndShift(passed: number, ease: number, scrollRoom: number) {
  const endEase = Math.min(ease, scrollRoom);

  if (passed <= endEase * -1) return 0;
  if (passed < endEase) return ((passed + endEase) ** 2 / (endEase * 4)) * -1;

  return Math.min(passed, ease) * -1;
}

// 스크롤 위치에 따른 감속 값
export function getEaseValues(
  section: HTMLElement,
  pin: PinValues,
): EaseValues {
  const { ease } = pin;
  const { length, moved } = getScroll(section, pin);
  const startRatio = clampRatio((moved + ease) / (2 * ease));
  const fadeRatio = clampRatio(
    (section.getBoundingClientRect().top * -1) / FADE_DISTANCE,
  );
  const labelShift = getEndShift(
    moved - length,
    ease,
    getScrollRoom(section, length - moved),
  );

  return {
    shift: ease * -1 * (1 - (1 - startRatio) ** 2) + labelShift,
    labelShift,
    fadeHeight:
      FADE_HEIGHT.start + (FADE_HEIGHT.end - FADE_HEIGHT.start) * fadeRatio,
  };
}

// 스크롤 거리 비율에 따른 진행 목표값
export function getTargetProgress(scrollRatio: number) {
  const distance = clampRatio(scrollRatio) * TOTAL_DISTANCE;

  return TRANSITION_RANGES.reduce(
    (sum, { start, end }) =>
      sum + easeInOut(clampRatio((distance - start) / (end - start))),
    0,
  );
}

// 단계 클릭 시 이동 위치의 스크롤 거리 비율
export function getStepScrollRatio(index: number) {
  return STEP_DISTANCES[index] / TOTAL_DISTANCE;
}

// 진행값에 따른 현재 단계 순서
export function getActiveIndex(progress: number) {
  const index = Math.floor(progress);

  return progress - index >= REACHED_RATIO ? index + 1 : index;
}

// 선 조각 하나의 너비 px
export function getDashWidth() {
  const { fontSize } = getComputedStyle(document.documentElement);

  return parseFloat(fontSize) * DASH_WIDTH_RATIO;
}

// 단계 도착 비율, 넘어간 비율, 연두색 선 조각 개수
export function getStepValues(
  progress: number,
  index: number,
  dashCount: number,
) {
  const passed = progress - index;
  const getReached = (ratio: number) =>
    easeInOut(clampRatio((ratio - STEP_START_RATIO) / (1 - STEP_START_RATIO)));

  return {
    arrive: getReached(passed + 1),
    leave: getReached(passed),
    lineCount:
      passed >= REACHED_RATIO
        ? Math.ceil(dashCount)
        : Math.floor(dashCount * clampRatio(passed)),
  };
}

// 진행값에 따른 폰 화면 값
export function getScreenValues(progress: number, index: number): ScreenValues {
  return {
    shift: index === 0 ? 0 : 1 - clampRatio(progress - (index - 1)),
    dim: clampRatio((progress - index) / DIM_END_RATIO),
  };
}

// 단계 클릭 전환 중 어두운 비율
function getTransitionDim(start: number, end: number, ratio: number) {
  if (end === start) return start;
  if (end > start) return clampRatio(start + ratio / DIM_END_RATIO);

  return Math.min(start, clampRatio((1 - ratio) / DIM_END_RATIO));
}

// 단계 클릭 전환 중 폰 화면 값
export function getTransitionScreenValues(
  start: ScreenValues,
  end: ScreenValues,
  ratio: number,
): ScreenValues {
  return {
    shift: start.shift + (end.shift - start.shift) * ratio,
    dim: getTransitionDim(start.dim, end.dim, ratio),
  };
}
