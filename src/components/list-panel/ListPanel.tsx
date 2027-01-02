// src/components/list-panel/ListPanel.tsx

'use client';

import {
  useEffect,
  useEffectEvent,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from 'react';
import CircleButton from '@/components/button/CircleButton';
import FilterChip, {
  type FilterChipItem,
} from '@/components/filter-chip/FilterChip';
import SvgIcon from '@/components/icon/SvgIcon';
import RemainingTime from '@/components/remaining-time/RemainingTime';
import Skeleton from '@/components/skeleton/Skeleton';
import StationItem, {
  type StationItemBaseProps,
} from '@/components/station-item/StationItem';
import Tab, { type TabHandle } from '@/components/tab/Tab';
import UpdateInfo from '@/components/update-info/UpdateInfo';
import { usePanelDrag } from '@/hooks/usePanelDrag';
import { useScrollFit } from '@/hooks/useScrollFit';
import { useSheetDrag } from '@/hooks/useSheetDrag';
import styles from './ListPanel.module.scss';

type Target = StationItemBaseProps['target'];

interface Station extends Pick<
  StationItemBaseProps,
  'name' | 'distance' | 'address' | 'value' | 'href'
> {
  id: string;
}

export interface ListPanelHandle {
  // 지도 위에 겹쳐 표시하는 현재 위치로 이동, PC 토글 버튼 요소 반환
  getCovers: () => (HTMLElement | null)[];
  // 선택한 탭으로 스크롤 없이 포커스 이동
  focusTab: () => void;
}

interface ListPanelProps {
  // PageTitle
  title: ReactNode;
  // 선택한 탭, gas 주유소, ev 충전소
  target: Target;
  onTargetChange: (target: Target) => void;
  // 데이터 조회 시각
  fetchedAt?: Date;
  filters: FilterChipItem[];
  selectedFilters: string[];
  onFilterChange: (value: string[]) => void;
  stations: Station[];
  // 선택한 카드 id
  selectedId?: string;
  onSelect: (id: string) => void;
  // 로딩 여부
  loading?: boolean;
  // 결과 없음 화면
  empty: ReactNode;
  onRefresh: () => void;
  // 새로고침 제한 종료 시각 ms
  refreshLockedUntil?: number;
  onLocate: () => void;
  // 바텀 시트 높이 변경 콜백
  onHeightChange?: (height: number, isDragging: boolean) => void;
  // PC 패널 닫힘 상태 변경 콜백
  onClosedChange?: (isClosed: boolean) => void;
  ref?: Ref<ListPanelHandle>;
}

const PANEL_LABEL = '목록 패널';
const LOCATE_LABEL = '현재 위치로 이동';
const TAB_LABEL = '찾을 곳';
const TAB_ITEMS = [
  { value: 'gas', label: '주유소' },
  { value: 'ev', label: '전기' },
];
// 주유소, 충전소별 aria-label
const TARGET_LABELS = Object.freeze({
  gas: {
    list: '주유소 목록',
    refresh: '가격 새로고침',
    filter: '브랜드 필터',
  },
  ev: {
    list: '충전소 목록',
    refresh: '충전소 새로고침',
    filter: '충전기 타입',
  },
});
const SKELETON_KEYS = [0, 1, 2];
// 표시 영역 허용 오차 px
const VISIBLE_TOLERANCE = 1;

// 가려진 카드 위치로 스크롤
function revealCard(container: HTMLElement, card: HTMLElement) {
  const area = container.getBoundingClientRect();
  const target = card.getBoundingClientRect();
  const isStartCut = target.top < area.top - VISIBLE_TOLERANCE;
  const isEndCut = target.bottom > area.bottom + VISIBLE_TOLERANCE;

  if (!isStartCut && !isEndCut) return;

  const distance = isStartCut
    ? target.top - area.top
    : target.bottom - area.bottom;
  const isReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  container.scrollTo({
    top: container.scrollTop + distance,
    behavior: isReducedMotion ? 'auto' : 'smooth',
  });
}

export default function ListPanel({
  title,
  target,
  onTargetChange,
  fetchedAt,
  filters,
  selectedFilters,
  onFilterChange,
  stations,
  selectedId,
  onSelect,
  loading = false,
  empty,
  onRefresh,
  refreshLockedUntil,
  onLocate,
  onHeightChange,
  onClosedChange,
  ref,
}: ListPanelProps) {
  const sheetId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const tabRef = useRef<TabHandle>(null);
  // 화면 반영 직전 새로고침 버튼 포커스 여부
  const isRefreshFocusedRef = useRef(false);
  const cardRefs = useRef(new Map<string, HTMLLIElement>());
  // 목록에서 선택한 카드 id
  const pressedIdRef = useRef<string | null>(null);
  const previousIdRef = useRef(selectedId);
  // requestAnimationFrame id
  const focusFrameRef = useRef(0);
  // PC 패널 닫힘 여부
  const [isClosed, setIsClosed] = useState(false);
  // PC 토글 버튼 hover 여부
  const [isToggleHover, setIsToggleHover] = useState(false);
  // PC 토글 버튼 active 여부
  const [isToggleActive, setIsToggleActive] = useState(false);
  // 로딩, 스켈레톤 전환 중 목록 스크롤 잠금 여부
  const [isListLocked, setIsListLocked] = useState(loading);
  // 새로고침 제한의 분 단위 남은 시간
  const [lockMinutes, setLockMinutes] = useState(0);
  // 이전 선택 탭
  const [previousTarget, setPreviousTarget] = useState(target);
  // 탭 변경 시 스크롤 영역 재측정
  const isFit = useScrollFit(scrollRef, target);
  const { height, isMin, isDragging, toggleHeight, isMinSheet } = useSheetDrag({
    rootRef,
    titleRef,
    sheetRef,
    handleRef,
    scrollRef,
    ignoreRef: locationRef,
    isScrollLocked: isFit || isListLocked,
    onHeightChange,
  });
  // 클릭, 드래그로 바뀐 닫힘 상태 저장과 전달
  const changeClosed = (nextClosed: boolean) => {
    setIsClosed(nextClosed);
    onClosedChange?.(nextClosed);
  };
  const { offset } = usePanelDrag({
    panelRef: rootRef,
    handleRef: toggleRef,
    isClosed,
    onClosedChange: changeClosed,
  });
  const labels = TARGET_LABELS[target];
  // 새로고침 제한 여부
  const isRefreshLocked = refreshLockedUntil !== undefined;

  // 탭 변경 시 잠금 초기화
  if (target !== previousTarget) {
    setPreviousTarget(target);
    setIsListLocked(loading);
  }

  if (loading && !isListLocked) setIsListLocked(true);

  useImperativeHandle(ref, () => ({
    getCovers: () => [locationRef.current, toggleRef.current],
    focusTab: () => tabRef.current?.focus(),
  }));

  // 포커스된 새로고침 버튼 비활성화 시 선택한 탭으로 포커스 이동
  useLayoutEffect(() => {
    if (isRefreshLocked && isRefreshFocusedRef.current) tabRef.current?.focus();
  }, [isRefreshLocked]);

  // disabled 반영 전 실행되는 ref 정리 함수에서 포커스 확인
  const connectRefreshButton = (element: HTMLElement | null) => () => {
    isRefreshFocusedRef.current = document.activeElement === element;
  };

  const revealSelected = useEffectEvent((id: string) => {
    const container = scrollRef.current;
    const card = cardRefs.current.get(id);

    if (container && card && !isMinSheet()) revealCard(container, card);
  });

  // 외부에서 선택한 카드 위치로 스크롤
  useEffect(() => {
    if (previousIdRef.current === selectedId) return;

    const isPressed = pressedIdRef.current === selectedId;

    previousIdRef.current = selectedId;
    pressedIdRef.current = null;

    if (selectedId !== undefined && !isPressed) revealSelected(selectedId);
  }, [selectedId]);

  // 언마운트 시 requestAnimationFrame 취소
  useEffect(() => () => cancelAnimationFrame(focusFrameRef.current), []);

  // 버튼 외부 pointerup 처리
  useEffect(() => {
    if (!isToggleActive) return;

    const release = () => setIsToggleActive(false);

    document.addEventListener('pointerup', release);
    document.addEventListener('pointercancel', release);

    return () => {
      document.removeEventListener('pointerup', release);
      document.removeEventListener('pointercancel', release);
    };
  }, [isToggleActive]);

  const handleSelect = (id: string) => {
    pressedIdRef.current = id;
    onSelect(id);
  };

  // 키보드 포커스 시 바텀 시트 초기 높이로 변경
  const handleListFocus = (event: FocusEvent<HTMLDivElement>) => {
    const { target: focused } = event;

    if (!isMinSheet() || !focused.matches(':focus-visible')) return;

    toggleHeight();
    cancelAnimationFrame(focusFrameRef.current);
    // 브라우저 기본 스크롤 이후 실행
    focusFrameRef.current = requestAnimationFrame(() => {
      const container = scrollRef.current;
      const card = [...cardRefs.current.values()].find((element) =>
        element.contains(focused),
      );

      if (!container || !card) return;

      container.scrollTop +=
        card.getBoundingClientRect().top -
        container.getBoundingClientRect().top;
    });
  };

  const handleToggleClick = () => {
    changeClosed(!isClosed);
  };

  const handleTogglePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse') setIsToggleHover(true);
  };

  const handleTogglePointerLeave = () => {
    setIsToggleHover(false);
  };

  const handleTogglePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.isPrimary && event.button === 0) setIsToggleActive(true);
  };

  return (
    <div
      ref={rootRef}
      className={[
        styles.listpanel,
        isClosed && styles['is-closed'],
        isToggleHover && styles['is-toggle-hover'],
        isToggleActive && styles['is-toggle-active'],
        offset !== null && styles['is-dragging'],
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        {
          ...(height !== null && { '--listpanel-height': `${height}px` }),
          ...(offset !== null && { '--listpanel-offset-x': `${offset}px` }),
        } as CSSProperties
      }
    >
      <div ref={titleRef} className={styles.title}>
        {title}
      </div>
      <section
        ref={sheetRef}
        id={sheetId}
        aria-label={labels.list}
        className={[styles.sheet, isDragging && styles['is-dragging']]
          .filter(Boolean)
          .join(' ')}
      >
        <div ref={locationRef} className={styles.location}>
          <CircleButton
            icon="my-location-line"
            aria-label={LOCATE_LABEL}
            onClick={onLocate}
          />
        </div>
        <button
          ref={handleRef}
          type="button"
          aria-label={PANEL_LABEL}
          aria-expanded={!isMin}
          aria-controls={sheetId}
          className={styles.handle}
          onClick={toggleHeight}
        />
        <Tab
          ref={tabRef}
          items={TAB_ITEMS}
          value={target}
          onChange={(value) => onTargetChange(value as Target)}
          aria-label={TAB_LABEL}
          action={
            <CircleButton
              ref={connectRefreshButton}
              bordered
              refresh
              icon="refresh-line"
              aria-label={
                isRefreshLocked
                  ? `${labels.refresh}, ${lockMinutes}분 후 가능`
                  : labels.refresh
              }
              disabled={isRefreshLocked}
              className={styles.refresh}
              onClick={onRefresh}
            >
              {isRefreshLocked && (
                <RemainingTime
                  until={refreshLockedUntil}
                  onMinutesChange={setLockMinutes}
                />
              )}
            </CircleButton>
          }
          className={styles.tab}
          panelClassName={styles.tabpanel}
        >
          <UpdateInfo target={target} fetchedAt={fetchedAt} />
          <div className={styles.filter}>
            <FilterChip
              key={target}
              aria-label={labels.filter}
              items={filters}
              value={selectedFilters}
              onChange={onFilterChange}
              className={styles.chips}
            />
          </div>
          <div
            key={target}
            ref={scrollRef}
            className={[
              styles.scroll,
              isMin && styles['is-min'],
              isFit && styles['is-fit'],
              isListLocked && styles['is-loading'],
            ]
              .filter(Boolean)
              .join(' ')}
            onFocus={handleListFocus}
          >
            <Skeleton
              loading={loading}
              fallback={
                <ol role="list" className={styles.stations}>
                  {SKELETON_KEYS.map((key) => (
                    <li key={key}>
                      <StationItem loading />
                    </li>
                  ))}
                </ol>
              }
              className={styles.skeleton}
              onEnd={() => setIsListLocked(false)}
            >
              {stations.length === 0 ? (
                <div className={styles.empty}>{empty}</div>
              ) : (
                <ol role="list" className={styles.stations}>
                  {stations.map(({ id, ...station }) => (
                    <li
                      key={id}
                      ref={(element) => {
                        if (element) cardRefs.current.set(id, element);

                        return () => {
                          cardRefs.current.delete(id);
                        };
                      }}
                    >
                      <StationItem
                        {...station}
                        target={target}
                        selected={id === selectedId}
                        onSelect={() => handleSelect(id)}
                      />
                    </li>
                  ))}
                </ol>
              )}
            </Skeleton>
          </div>
        </Tab>
      </section>
      <button
        ref={toggleRef}
        type="button"
        aria-label={PANEL_LABEL}
        aria-expanded={!isClosed}
        aria-controls={sheetId}
        className={styles.toggle}
        onClick={handleToggleClick}
        onPointerEnter={handleTogglePointerEnter}
        onPointerLeave={handleTogglePointerLeave}
        onPointerDown={handleTogglePointerDown}
      >
        <SvgIcon
          name="chevron-left-line"
          noShrink
          className={styles['toggle-icon']}
        />
      </button>
    </div>
  );
}
