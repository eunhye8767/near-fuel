// src/components/filter-chip/FilterChip.tsx

'use client';

import { useEffect, useEffectEvent, useRef, type FocusEvent } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import { useDragScroll } from '@/hooks/useDragScroll';
import styles from './FilterChip.module.scss';

export type FilterChipItem = {
  value: string;
  label: string;
} & (
  | {
      // icon 폴더 파일명
      icon: string;
      logo?: never;
    }
  | {
      icon?: never;
      // logo 폴더 파일명
      logo: string;
    }
);

interface FilterChipProps {
  'aria-label': string;
  items: FilterChipItem[];
  // 선택한 칩 value 목록
  value: string[];
  onChange: (value: string[]) => void;
  // 루트 요소 추가 클래스
  className?: string;
}

// 표시 영역 허용 오차 px
const VISIBLE_TOLERANCE = 1;

// 가려진 칩 위치로 스크롤
function revealChip(
  container: HTMLElement,
  chip: HTMLElement,
  smooth: boolean,
) {
  const area = container.getBoundingClientRect();
  const target = chip.getBoundingClientRect();
  const isStartCut = target.left < area.left - VISIBLE_TOLERANCE;
  const isEndCut = target.right > area.right + VISIBLE_TOLERANCE;

  if (!isStartCut && !isEndCut) return;

  const style = getComputedStyle(container);
  // scroll-padding을 반영한 스크롤 거리
  const distance = isStartCut
    ? target.left - (area.left + (parseFloat(style.scrollPaddingLeft) || 0))
    : target.right - (area.right - (parseFloat(style.scrollPaddingRight) || 0));

  container.scrollTo({
    left: container.scrollLeft + distance,
    behavior: smooth ? 'smooth' : 'auto',
  });
}

// 부드러운 스크롤 적용 여부
function isSmoothScroll() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function FilterChip({
  'aria-label': ariaLabel,
  items,
  value,
  onChange,
  className,
}: FilterChipProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // requestAnimationFrame id
  const focusFrameRef = useRef(0);

  useDragScroll(containerRef);

  const reveal = (index: number, smooth: boolean) => {
    const container = containerRef.current;
    const chip = chipRefs.current[index];

    if (container && chip) revealChip(container, chip, smooth);
  };

  // 초기 선택 칩 위치로 스크롤
  const revealFirstSelected = useEffectEvent(() => {
    reveal(
      items.findIndex((item) => value.includes(item.value)),
      false,
    );
  });

  useEffect(() => {
    let isMounted = true;

    revealFirstSelected();
    // 웹폰트 로드 후 스크롤 위치 보정
    document.fonts.ready.then(() => {
      if (isMounted) revealFirstSelected();
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // 언마운트 시 requestAnimationFrame 취소
  useEffect(() => () => cancelAnimationFrame(focusFrameRef.current), []);

  const handleClick = (itemValue: string, index: number) => {
    onChange(
      value.includes(itemValue)
        ? value.filter((selected) => selected !== itemValue)
        : [...value, itemValue],
    );
    reveal(index, isSmoothScroll());
  };

  // 키보드 포커스 시 칩 위치로 스크롤
  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const chip = event.target;

    cancelAnimationFrame(focusFrameRef.current);
    // 브라우저 기본 스크롤 이후 실행
    focusFrameRef.current = requestAnimationFrame(() => {
      const container = containerRef.current;

      if (container && chip.matches(':focus-visible')) {
        revealChip(container, chip, isSmoothScroll());
      }
    });
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={[styles.filterchip, className].filter(Boolean).join(' ')}
      onFocus={handleFocus}
    >
      {items.map((item, index) => {
        const isSelected = value.includes(item.value);

        return (
          <button
            key={item.value}
            ref={(element) => {
              chipRefs.current[index] = element;
            }}
            type="button"
            aria-pressed={isSelected}
            className={[styles.item, isSelected && styles['is-selected']]
              .filter(Boolean)
              .join(' ')}
            onClick={() => handleClick(item.value, index)}
          >
            {item.icon !== undefined ? (
              <SvgIcon name={item.icon} noShrink className={styles.icon} />
            ) : (
              <SvgIcon name={item.logo} logo noShrink />
            )}
            <span className={styles.text}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
