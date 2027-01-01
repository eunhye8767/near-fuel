// src/components/main/archive/Archive.tsx

'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import SvgIcon from '@/components/icon/SvgIcon';
import { BREAKPOINT } from '@/constants/breakpoint';
import { IMAGE_WIDTH } from '@/constants/image-width';
import archive from '@/data/archive.json';
import { useDragScroll } from '@/hooks/useDragScroll';
import {
  getCurrentIndex,
  getDraggedIndex,
  getMovedIndex,
  getScrollValues,
  POSITION_TOLERANCE,
  type ScrollValues,
} from './scroll';
import styles from './Archive.module.scss';

// 썸네일 폴더 일괄 로드
const IMAGES = import.meta.glob<StaticImageData>('./archive-*.png', {
  base: '../../../assets/images/main',
  import: 'default',
  eager: true,
});
// 제목 id
const TITLE_ID = 'archive-title';
// 작업 종류 탭
const TABS = Object.freeze([
  { category: null, label: '전체' },
  { category: 'project', label: '프로젝트' },
  { category: 'ai', label: 'AI 작업' },
]);
// 이동 종료 판단 시간 ms
const SCROLL_END_DELAY = 100;
// 썸네일 srcset 선택 기준 너비
const IMAGE_SIZES = `(min-width: ${BREAKPOINT.pc}px) ${IMAGE_WIDTH.archive.pc}px, ${IMAGE_WIDTH.archive.viewport}vw`;

// 탭별 카드 데이터
function filterItems(category: string | null) {
  return category
    ? archive.filter((item) => item.category === category)
    : archive;
}

export default function Archive() {
  // 선택된 탭 순서
  const [tabIndex, setTabIndex] = useState(0);
  // 선택된 탭의 카드 중 현재 카드 순서
  const [activeIndex, setActiveIndex] = useState(0);
  // 첫 카드 전체 표시 여부
  const [isFirstVisible, setIsFirstVisible] = useState(true);
  // 마지막 카드 전체 표시 여부
  const [isLastVisible, setIsLastVisible] = useState(false);
  // 드래그 시작부터 이동 종료까지의 여부
  const [isDragging, setIsDragging] = useState(false);
  // 화살표, 탭, 카드 포커스에 의한 이동 여부
  const [isMoving, setIsMoving] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  // 이동 중인 목표 카드 순서
  const targetIndexRef = useRef<number | null>(null);
  // 마우스 버튼을 누른 드래그 여부
  const isPressedRef = useRef(false);
  // 탭 변경 직후 스크롤 위치 0 유지 여부
  const isResetRef = useRef(false);
  // 이동 종료 setTimeout id
  const endTimerRef = useRef<number | undefined>(undefined);
  // 카드 포커스 requestAnimationFrame id
  const focusFrameRef = useRef(0);
  // 선택된 탭의 카드
  const items = filterItems(TABS[tabIndex].category);

  // 현재 카드와 화살표 상태 갱신
  const updateCurrent = (values: ScrollValues) => {
    setActiveIndex(getCurrentIndex(values, values.scrollLeft));
    setIsFirstVisible(values.visibility.at(0) ?? true);
    setIsLastVisible(values.visibility.at(-1) ?? true);
  };
  // 선택된 탭의 카드 위치 계산
  const measure = (list: HTMLElement, category = TABS[tabIndex].category) => {
    const tabItems = filterItems(category);

    return getScrollValues(
      list,
      itemRefs.current
        .filter((_, index) => tabItems.includes(archive[index]))
        .filter((item) => item !== null),
    );
  };
  const endMove = () => {
    window.clearTimeout(endTimerRef.current);
    targetIndexRef.current = null;
    isResetRef.current = false;
    setIsDragging(false);
    setIsMoving(false);
  };
  const scheduleEnd = () => {
    window.clearTimeout(endTimerRef.current);
    endTimerRef.current = window.setTimeout(endMove, SCROLL_END_DELAY);
  };
  // 카드 정렬 위치로 스크롤
  const moveTo = (
    list: HTMLElement,
    { positions, scrollLeft }: ScrollValues,
    index: number,
  ) => {
    const isReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    targetIndexRef.current = index;
    isResetRef.current = false;
    setIsMoving(true);
    list.scrollTo({
      left: positions[index],
      behavior: isReducedMotion ? 'instant' : 'smooth',
    });

    // scroll 이벤트가 없는 제자리 이동 종료
    if (Math.abs(positions[index] - scrollLeft) <= POSITION_TOLERANCE) {
      scheduleEnd();
    }
  };

  const handleResize = useEffectEvent((list: HTMLElement) => {
    updateCurrent(measure(list));
  });

  useEffect(() => {
    const list = listRef.current;

    if (!list) return;

    const observer = new ResizeObserver(() => handleResize(list));

    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  // 언마운트 시 setTimeout, requestAnimationFrame 취소
  useEffect(
    () => () => {
      window.clearTimeout(endTimerRef.current);
      window.cancelAnimationFrame(focusFrameRef.current);
    },
    [],
  );

  const handleDragStart = () => {
    window.clearTimeout(endTimerRef.current);
    isPressedRef.current = true;
    isResetRef.current = false;
    targetIndexRef.current = null;
    // 드래그 스크롤 전에 scroll-snap-type 해제
    flushSync(() => setIsDragging(true));
  };
  const handleDragEnd = (startScrollLeft: number) => {
    const list = listRef.current;

    isPressedRef.current = false;

    if (!list) return;

    const values = measure(list);

    moveTo(list, values, getDraggedIndex(values, startScrollLeft));
  };

  useDragScroll(tabsRef);
  useDragScroll(listRef, handleDragStart, handleDragEnd);

  const handleScroll = () => {
    const list = listRef.current;

    if (!list) return;

    // 취소된 smooth 스크롤의 남은 이동 제거
    if (isResetRef.current && list.scrollLeft !== 0) {
      list.scrollTo({ left: 0, behavior: 'instant' });
      return;
    }

    updateCurrent(measure(list));
    if (!isPressedRef.current) scheduleEnd();
  };
  const handleArrowClick = (direction: 1 | -1) => {
    const list = listRef.current;
    const isDisabled = direction === 1 ? isLastVisible : isFirstVisible;

    if (!list || isDisabled) return;

    const values = measure(list);
    const index =
      targetIndexRef.current ?? getCurrentIndex(values, values.scrollLeft);

    moveTo(list, values, getMovedIndex(values, index, direction));
  };
  // 일부만 보이는 카드에 키보드 포커스 시 카드 정렬 위치로 스크롤
  const handleLinkFocus = (link: HTMLAnchorElement, index: number) => {
    window.cancelAnimationFrame(focusFrameRef.current);

    if (!link.matches(':focus-visible')) return;

    const showLink = () => {
      const list = listRef.current;

      if (!list) return;

      const values = measure(list);

      if (!values.visibility[index] || targetIndexRef.current !== null) {
        moveTo(list, values, index);
      }
    };

    // 브라우저 기본 스크롤과 SideProject의 포커스 스크롤 이후 실행
    focusFrameRef.current = window.requestAnimationFrame(() => {
      focusFrameRef.current = window.requestAnimationFrame(showLink);
    });
  };
  const handleTabClick = (index: number) => {
    const list = listRef.current;

    if (!list || index === tabIndex) return;

    // 스크롤 위치 계산 전에 표시할 카드 변경
    flushSync(() => {
      setTabIndex(index);
      setActiveIndex(0);
      endMove();
      setIsMoving(true);
    });
    isResetRef.current = true;
    list.scrollTo({ left: 0, behavior: 'instant' });
    scheduleEnd();
    updateCurrent(measure(list, TABS[index].category));
    // 카드 투명도 transition 생략
    itemRefs.current.forEach((item) => {
      item?.getAnimations().forEach((animation) => animation.finish());
    });
  };

  // 데이터 없음 예외 처리
  if (archive.length === 0) {
    return null;
  }

  return (
    <section id="archive" className={styles.archive} aria-labelledby={TITLE_ID}>
      <div className={styles.body}>
        <h2 id={TITLE_ID} className={styles.title}>
          Archive
        </h2>
        <div
          ref={tabsRef}
          className={styles.tabs}
          role="group"
          aria-label="작업 종류"
        >
          {TABS.map((tab, index) => {
            const isSelected = index === tabIndex;

            return (
              <button
                key={tab.label}
                type="button"
                className={[styles.tab, isSelected && styles['is-selected']]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={isSelected}
                onClick={() => handleTabClick(index)}
              >
                <span className={styles['tab-text']}>{tab.label}</span>{' '}
                <span className={styles['tab-count']}>
                  {filterItems(tab.category).length}
                </span>
              </button>
            );
          })}
        </div>
        <ul
          ref={listRef}
          role="list"
          className={[
            styles.list,
            isDragging && styles['is-dragging'],
            isMoving && styles['is-moving'],
          ]
            .filter(Boolean)
            .join(' ')}
          aria-label="작업 목록"
          onScroll={handleScroll}
        >
          {archive.map((item, index) => {
            const image = IMAGES[`./${item.image}`];

            return (
              <li
                key={item.url}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                className={[
                  styles.item,
                  item === items[activeIndex] && styles['is-active'],
                ]
                  .filter(Boolean)
                  .join(' ')}
                hidden={!items.includes(item)}
              >
                <a
                  className={styles.link}
                  href={item.url}
                  target="_blank"
                  rel="noopener"
                  draggable={false}
                  onFocus={(event) =>
                    handleLinkFocus(event.currentTarget, items.indexOf(item))
                  }
                >
                  <div className={styles.thumbnail}>
                    {image && (
                      <Image
                        className={styles.image}
                        src={image}
                        alt=""
                        sizes={IMAGE_SIZES}
                        draggable={false}
                      />
                    )}
                  </div>
                  <h3 className={styles.name}>{item.title}</h3>
                  <p className={styles.description}>
                    <span>{item.description}</span>{' '}
                    <span className={styles.layout}>{item.layout}</span>
                  </p>
                  <div className={styles.more}>
                    <span className={styles['more-text']}>사이트 보기</span>
                    <SvgIcon
                      name="external-link-line"
                      className={styles['more-icon']}
                    />
                    <span className="sr-only"> 새 창 열림</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="이전 작업"
            aria-disabled={isFirstVisible || undefined}
            onClick={() => handleArrowClick(-1)}
          >
            <SvgIcon name="arrow-left-line" className={styles['arrow-icon']} />
          </button>
          <p className={styles.count}>
            <span className={styles.current}>
              {Math.min(activeIndex + 1, items.length)}
            </span>{' '}
            / {items.length}
          </p>
          <button
            type="button"
            className={styles.arrow}
            aria-label="다음 작업"
            aria-disabled={isLastVisible || undefined}
            onClick={() => handleArrowClick(1)}
          >
            <SvgIcon name="arrow-right-line" className={styles['arrow-icon']} />
          </button>
        </div>
      </div>
    </section>
  );
}
