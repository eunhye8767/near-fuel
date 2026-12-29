// src/hooks/useSheetDrag.ts

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type RefObject,
} from 'react';

// 끌기 판정 이동 거리 px
const DRAG_THRESHOLD = 5;
// main 높이 대비 처음 높이
const INITIAL_RATIO = 0.5;
// 최소 높이에서 보이는 목록 높이 px, 카드 높이 114의 15%
const MIN_LIST_HEIGHT = 17;
// 타이틀과 시트 사이 px, 간격 10 + 현재 위치로 이동 버튼 48 + 간격 10
const BUTTON_SPACE = 10 + 48 + 10;
// 최소 높이 판정 허용 오차 px
const MIN_TOLERANCE = 1;

interface SheetDragOptions {
  // main 바로 아래 최상위 요소
  rootRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  sheetRef: RefObject<HTMLElement | null>;
  handleRef: RefObject<HTMLElement | null>;
  // 세로 스크롤 영역
  scrollRef: RefObject<HTMLElement | null>;
  // 끌기 제외 요소
  ignoreRef?: RefObject<HTMLElement | null>;
  // 목록 스크롤 막힘
  isScrollLocked?: boolean;
  onHeightChange?: (height: number, isDragging: boolean) => void;
}

interface SheetState {
  // 높이 px, 변경 전은 null
  height: number | null;
  isMin: boolean;
  isDragging: boolean;
}

// sheet 시트 높이 변경, scroll 마우스 목록 스크롤, none 동작 없음
type DragMode = 'sheet' | 'scroll' | 'none';

function clamp(height: number, { min, max }: { min: number; max: number }) {
  return Math.min(Math.max(height, min), max);
}

export function useSheetDrag({
  rootRef,
  titleRef,
  sheetRef,
  handleRef,
  scrollRef,
  ignoreRef,
  isScrollLocked = false,
  onHeightChange,
}: SheetDragOptions) {
  const [state, setState] = useState<SheetState>({
    height: null,
    isMin: false,
    isDragging: false,
  });
  const rangeRef = useRef({ min: 0, max: 0 });
  // 같은 값 중복 전달 방지
  const reportedRef = useRef({ height: -1, isDragging: false });
  // 진행 중인 목록 스크롤 끌기 종료 함수
  const endScrollRef = useRef<(() => void) | null>(null);

  // 손잡이 출력 여부로 시트 배치 판단
  const isSheet = () => Boolean(handleRef.current?.getClientRects().length);

  // 높이 범위 갱신과 처음 높이 반환, 시트 배치가 아니면 null
  const measure = () => {
    const main = rootRef.current?.parentElement;
    const title = titleRef.current;
    const sheet = sheetRef.current;
    const scroll = scrollRef.current;

    if (!main || !title || !sheet || !scroll || !isSheet()) return null;

    const min =
      scroll.getBoundingClientRect().top -
      sheet.getBoundingClientRect().top +
      MIN_LIST_HEIGHT;
    const max = main.clientHeight - title.offsetHeight - BUTTON_SPACE;

    rangeRef.current = { min, max: Math.max(min, max) };

    return main.clientHeight * INITIAL_RATIO;
  };

  const applyHeight = (
    height: number,
    isDragging: boolean,
    // 처음 높이 유지 시 null
    styleHeight: number | null = height,
  ) => {
    const isMin = height <= rangeRef.current.min + MIN_TOLERANCE;
    const reported = reportedRef.current;

    setState({ height: styleHeight, isMin, isDragging });

    if (isMin && scrollRef.current) scrollRef.current.scrollTop = 0;

    if (reported.height !== height || reported.isDragging !== isDragging) {
      reportedRef.current = { height, isDragging };
      onHeightChange?.(height, isDragging);
    }
  };

  // 최소이면 처음 높이, 최소보다 높으면 최소
  const toggleHeight = () => {
    const initial = measure();

    if (initial === null) return;

    applyHeight(
      state.isMin ? clamp(initial, rangeRef.current) : rangeRef.current.min,
      false,
    );
  };

  const isMinSheet = () => state.isMin && isSheet();

  const handleResize = useEffectEvent(() => {
    const initial = measure();

    if (initial === null) return;

    const current = state.height ?? initial;
    const next = clamp(current, rangeRef.current);

    applyHeight(next, state.isDragging, next === current ? state.height : next);
  });

  const isDragReady = useEffectEvent(() => isSheet());
  const isListScrollable = useEffectEvent(
    () => !state.isMin && !isScrollLocked,
  );
  const startDrag = useEffectEvent(() => {
    measure();
  });
  const changeHeight = useEffectEvent((height: number, isDragging: boolean) => {
    const next = clamp(height, rangeRef.current);

    applyHeight(next, isDragging);

    return next;
  });

  useEffect(() => {
    const main = rootRef.current?.parentElement;
    const title = titleRef.current;

    if (!main || !title) return;

    const observer = new ResizeObserver(() => handleResize());

    observer.observe(main);
    observer.observe(title);

    return () => observer.disconnect();
  }, [rootRef, titleRef]);

  useEffect(() => {
    const sheet = sheetRef.current;

    if (!sheet) return;

    // 누른 포인터, 없으면 null
    let pointerId: number | null = null;
    let isMouse = false;
    let isInList = false;
    let startX = 0;
    let startY = 0;
    let startHeight = 0;
    let startScrollTop = 0;
    let lastHeight = 0;
    // 방향 판정 전은 null
    let mode: DragMode | null = null;
    let isClickBlocked = false;

    const getMode = (distanceX: number, distanceY: number): DragMode => {
      if (Math.abs(distanceX) >= Math.abs(distanceY)) return 'none';
      // 최소 높이이거나 목록 스크롤이 막히면 목록에서도 높이 변경
      if (!isInList || !isListScrollable()) return 'sheet';

      // 터치, 펜은 브라우저 기본 스크롤
      return isMouse ? 'scroll' : 'none';
    };

    const finish = () => {
      if (mode === 'sheet') changeHeight(lastHeight, false);

      pointerId = null;
      mode = null;
    };

    const handlePointerDown = (event: PointerEvent) => {
      // 포인터 종류 구분 없이 클릭 무시 해제
      isClickBlocked = false;

      if (ignoreRef?.current?.contains(event.target as Node)) return;

      if (!event.isPrimary || event.button !== 0 || !isDragReady()) return;

      pointerId = event.pointerId;
      isMouse = event.pointerType === 'mouse';
      isInList = Boolean(scrollRef.current?.contains(event.target as Node));
      startX = event.clientX;
      startY = event.clientY;
      mode = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      // 화면 밖에서 버튼을 놓은 경우
      if (event.buttons === 0) {
        finish();
        return;
      }

      const distanceX = event.clientX - startX;
      const distanceY = event.clientY - startY;

      if (mode === null) {
        if (Math.hypot(distanceX, distanceY) < DRAG_THRESHOLD) return;

        mode = getMode(distanceX, distanceY);
        // 가로로 끈 마우스 클릭 포함, 터치는 짧은 가로 흔들림의 탭 허용
        isClickBlocked = mode !== 'none' || isMouse;

        if (mode === 'none') return;

        startDrag();
        startHeight = sheet.getBoundingClientRect().height;
        startScrollTop = scrollRef.current?.scrollTop ?? 0;
        // 누를 때 고정하면 클릭 대상이 시트로 바뀌어 하위 버튼 클릭 누락
        sheet.setPointerCapture(event.pointerId);
      }

      if (mode === 'none') return;

      // useDragScroll 전달 방지
      event.stopPropagation();

      if (mode === 'sheet') {
        lastHeight = changeHeight(startHeight - distanceY, true);
      } else if (scrollRef.current) {
        scrollRef.current.scrollTop = startScrollTop - distanceY;
      }
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerId === pointerId) finish();
    };

    const handlePointerCancel = (event: PointerEvent) => {
      if (event.pointerId === pointerId) finish();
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

    // 마우스로 누르는 동안 글자 선택, 링크 끌기 방지
    const preventMouseDefault = (event: Event) => {
      if (pointerId !== null && isMouse) event.preventDefault();
    };

    endScrollRef.current = () => {
      if (mode === 'scroll') finish();
    };
    sheet.addEventListener('pointerdown', handlePointerDown);
    // 시트 밖으로 빠르게 벗어난 이동 포함, 하위 요소보다 먼저 실행
    document.addEventListener('pointermove', handlePointerMove, true);
    document.addEventListener('pointerup', handlePointerUp, true);
    document.addEventListener('pointercancel', handlePointerCancel, true);
    // 하위 요소 클릭 처리 전 실행
    sheet.addEventListener('click', handleClick, true);
    sheet.addEventListener('keydown', handleKeyDown);
    sheet.addEventListener('selectstart', preventMouseDefault);
    sheet.addEventListener('dragstart', preventMouseDefault);

    return () => {
      endScrollRef.current = null;
      sheet.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointermove', handlePointerMove, true);
      document.removeEventListener('pointerup', handlePointerUp, true);
      document.removeEventListener('pointercancel', handlePointerCancel, true);
      sheet.removeEventListener('click', handleClick, true);
      sheet.removeEventListener('keydown', handleKeyDown);
      sheet.removeEventListener('selectstart', preventMouseDefault);
      sheet.removeEventListener('dragstart', preventMouseDefault);
    };
  }, [sheetRef, scrollRef, ignoreRef]);

  // 끄는 중에 목록 스크롤이 막히면 목록 스크롤 끌기만 종료
  useEffect(() => {
    if (isScrollLocked) endScrollRef.current?.();
  }, [isScrollLocked]);

  return { ...state, toggleHeight, isMinSheet };
}
