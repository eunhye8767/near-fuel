// src/components/main/archive/scroll.ts

import { BREAKPOINT } from '@/constants/breakpoint';

// 카드 왼쪽 정렬 화면
const PC_QUERY = `(min-width: ${BREAKPOINT.pc}px)`;
// 다음 정렬 위치로 이동하는 드래그 거리 비율
const DRAG_RATIO = 0.2;
// 위치 비교 허용 오차 px
export const POSITION_TOLERANCE = 1;

export interface ScrollValues {
  scrollLeft: number;
  // 최대 스크롤 위치 px
  maxScrollLeft: number;
  // 카드별 정렬 위치 px
  positions: number[];
  // 카드별 전체 표시 여부, 1023 이하는 현재 카드만 해당
  visibility: boolean[];
}

// 카드 위치와 표시 상태
export function getScrollValues(
  list: HTMLElement,
  items: HTMLElement[],
): ScrollValues {
  const { scrollLeft, scrollWidth, clientWidth } = list;
  const listLeft = list.getBoundingClientRect().left;
  const maxScrollLeft = scrollWidth - clientWidth;
  const isPc = window.matchMedia(PC_QUERY).matches;
  // list 왼쪽 기준 카드 위치
  const rects = items.map((item) => {
    const { left, width } = item.getBoundingClientRect();

    return { left: left - listLeft, width };
  });
  const offsets = rects.map(
    ({ left, width }) =>
      scrollLeft + (isPc ? left : left + (width - clientWidth) / 2),
  );

  const positions = offsets.map((offset) =>
    Math.min(Math.max(offset, 0), maxScrollLeft),
  );
  const currentIndex = getCurrentIndex(
    { maxScrollLeft, positions },
    scrollLeft,
  );

  return {
    scrollLeft,
    maxScrollLeft,
    positions,
    visibility: rects.map(
      ({ left, width }, index) =>
        (isPc || index === currentIndex) &&
        left >= POSITION_TOLERANCE * -1 &&
        left + width <= clientWidth + POSITION_TOLERANCE,
    ),
  };
}

// 스크롤 위치에 해당하는 카드 순서
export function getCurrentIndex(
  {
    maxScrollLeft,
    positions,
  }: Pick<ScrollValues, 'maxScrollLeft' | 'positions'>,
  scrollLeft: number,
) {
  // 스크롤 끝의 마지막 카드
  if (
    maxScrollLeft > POSITION_TOLERANCE &&
    scrollLeft >= maxScrollLeft - POSITION_TOLERANCE
  ) {
    return positions.length - 1;
  }

  const gaps = positions.map((position) => Math.abs(position - scrollLeft));

  return gaps.reduce(
    (nearest, gap, index) =>
      gap < gaps[nearest] - POSITION_TOLERANCE ? index : nearest,
    0,
  );
}

// 카드 1개를 이동한 카드 순서
export function getMovedIndex(
  { positions }: ScrollValues,
  index: number,
  direction: 1 | -1,
) {
  if (direction === 1) return Math.min(index + 1, positions.length - 1);

  // 정렬 위치가 같은 카드를 제외한 이전 카드
  const previousIndex = positions.findLastIndex(
    (position) => position < positions[index] - POSITION_TOLERANCE,
  );

  return Math.max(previousIndex, 0);
}

// 정렬 위치를 유지하는 드래그 한계 위치
function getDragLimit(position: number, nextPosition = position) {
  return position + (nextPosition - position) * DRAG_RATIO;
}

// 드래그 후 이동할 카드 순서
export function getDraggedIndex(values: ScrollValues, startScrollLeft: number) {
  const { scrollLeft, maxScrollLeft, positions } = values;
  const distance = scrollLeft - startScrollLeft;

  // 위치 변화 없는 드래그 예외 처리
  if (Math.abs(distance) < POSITION_TOLERANCE) {
    return getCurrentIndex(values, scrollLeft);
  }

  // 중복을 제외한 정렬 위치
  const stops = positions.filter(
    (position, index) =>
      index === 0 || position - positions[index - 1] > POSITION_TOLERANCE,
  );
  const target =
    distance > 0
      ? (stops.find(
          (stop, index) => scrollLeft <= getDragLimit(stop, stops[index + 1]),
        ) ?? maxScrollLeft)
      : (stops.findLast(
          (stop, index) => scrollLeft >= getDragLimit(stop, stops[index - 1]),
        ) ?? stops[0]);

  // 스크롤 끝의 마지막 카드
  if (target >= maxScrollLeft - POSITION_TOLERANCE) return positions.length - 1;

  return positions.indexOf(target);
}
