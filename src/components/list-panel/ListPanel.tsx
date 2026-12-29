// src/components/list-panel/ListPanel.tsx

'use client';

import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import CircleButton from '@/components/button/CircleButton';
import FilterChip, {
  type FilterChipItem,
} from '@/components/filter-chip/FilterChip';
import SvgIcon from '@/components/icon/SvgIcon';
import Skeleton from '@/components/skeleton/Skeleton';
import StationItem, {
  type StationItemBaseProps,
} from '@/components/station-item/StationItem';
import Tab from '@/components/tab/Tab';
import UpdateInfo from '@/components/update-info/UpdateInfo';
import { useSheetDrag } from '@/hooks/useSheetDrag';
import styles from './ListPanel.module.scss';

type Target = StationItemBaseProps['target'];

interface Station extends Pick<
  StationItemBaseProps,
  'name' | 'distance' | 'address' | 'value' | 'href'
> {
  id: string;
}

interface ListPanelProps {
  // PageTitle
  title: ReactNode;
  // 선택한 탭, gas 주유소, ev 충전소
  target: Target;
  onTargetChange: (target: Target) => void;
  // 데이터를 받아온 시각
  fetchedAt: Date;
  filters: FilterChipItem[];
  selectedFilters: string[];
  onFilterChange: (value: string[]) => void;
  stations: Station[];
  // 선택한 카드 id
  selectedId?: string;
  onSelect: (id: string) => void;
  // 스켈레톤 노출
  loading?: boolean;
  // stations가 0개일 때 표시할 Empty
  empty: ReactNode;
  onRefresh: () => void;
  // 시트 높이 px, 처음 표시와 높이 변경 시 실행
  onHeightChange?: (height: number, isDragging: boolean) => void;
}

const PANEL_LABEL = '목록 패널';
const TAB_LABEL = '찾을 곳';
const TAB_ITEMS = [
  { value: 'gas', label: '주유소' },
  { value: 'ev', label: '전기' },
];
// target별 접근성 이름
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
// 보이는 영역 판정 허용 오차 px
const VISIBLE_TOLERANCE = 1;

// 보이는 영역 밖으로 잘린 카드만 목록 세로 이동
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
  onHeightChange,
}: ListPanelProps) {
  const sheetId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLLIElement>());
  // 목록에서 직접 누른 카드 id
  const pressedIdRef = useRef<string | null>(null);
  const previousIdRef = useRef(selectedId);
  // 포커스 카드 위치 이동 대기 프레임
  const focusFrameRef = useRef(0);
  // PC 패널 닫힘
  const [isClosed, setIsClosed] = useState(false);
  const { height, isMin, isDragging, toggleHeight, isMinSheet } = useSheetDrag({
    rootRef,
    titleRef,
    sheetRef,
    handleRef,
    scrollRef,
    disabled: loading,
    onHeightChange,
  });
  const labels = TARGET_LABELS[target];

  const revealSelected = useEffectEvent((id: string) => {
    const container = scrollRef.current;
    const card = cardRefs.current.get(id);

    if (container && card && !isMinSheet()) revealCard(container, card);
  });

  // 목록 밖에서 바뀐 선택만 카드 위치로 스크롤
  useEffect(() => {
    if (previousIdRef.current === selectedId) return;

    const isPressed = pressedIdRef.current === selectedId;

    previousIdRef.current = selectedId;
    pressedIdRef.current = null;

    if (selectedId !== undefined && !isPressed) revealSelected(selectedId);
  }, [selectedId]);

  // 언마운트 시 대기 중인 카드 위치 이동 취소
  useEffect(() => () => cancelAnimationFrame(focusFrameRef.current), []);

  const handleSelect = (id: string) => {
    pressedIdRef.current = id;
    onSelect(id);
  };

  // 최소 높이에서 키보드 포커스 시 처음 높이로 변경
  const handleListFocus = (event: FocusEvent<HTMLDivElement>) => {
    const { target: focused } = event;

    if (!isMinSheet() || !focused.matches(':focus-visible')) return;

    toggleHeight();
    cancelAnimationFrame(focusFrameRef.current);
    // 브라우저 기본 포커스 스크롤 이후 카드 위쪽 맞춤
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

  const handleToggleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setIsClosed(!isClosed);
    // 클릭 시 포커스를 주지 않는 브라우저 대응
    event.currentTarget.focus();
  };

  return (
    <div
      ref={rootRef}
      className={[styles.listpanel, isClosed && styles['is-closed']]
        .filter(Boolean)
        .join(' ')}
      style={
        height === null
          ? undefined
          : ({ '--listpanel-height': `${height}px` } as CSSProperties)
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
        <button
          ref={handleRef}
          type="button"
          aria-label={PANEL_LABEL}
          aria-expanded={!isMin}
          aria-controls={sheetId}
          aria-disabled={loading || undefined}
          className={styles.handle}
          onClick={toggleHeight}
        />
        <Tab
          items={TAB_ITEMS}
          value={target}
          onChange={(value) => onTargetChange(value as Target)}
          aria-label={TAB_LABEL}
          action={
            <CircleButton
              bordered
              refresh
              icon="refresh-line"
              aria-label={labels.refresh}
              onClick={onRefresh}
            />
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
              loading && styles['is-loading'],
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
        type="button"
        aria-label={PANEL_LABEL}
        aria-expanded={!isClosed}
        aria-controls={sheetId}
        className={styles.toggle}
        onClick={handleToggleClick}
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
