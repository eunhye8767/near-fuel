// src/components/filter-chip/FilterChipGroup.tsx

'use client';

import { useEffect, useEffectEvent, useRef, type FocusEvent } from 'react';
import { useDragScroll } from '@/hooks/useDragScroll';
import FilterChip from './FilterChip';
import styles from './FilterChipGroup.module.scss';

interface FilterChipItem {
  value: string;
  label: string;
  // icon 폴더 파일명
  icon?: string;
  // logo 폴더 파일명
  logo?: string;
}

interface FilterChipGroupProps {
  'aria-label': string;
  items: FilterChipItem[];
  // 선택한 칩 value 목록
  value: string[];
  onChange: (value: string[]) => void;
}

// 보이는 영역 판정 허용 오차 px
const VISIBLE_TOLERANCE = 1;

// 보이는 영역 밖으로 잘린 칩만 가로 이동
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
  // 잘린 쪽 칩 끝을 scroll-padding 안쪽 경계에 맞춤
  const distance = isStartCut
    ? target.left - (area.left + (parseFloat(style.scrollPaddingLeft) || 0))
    : target.right - (area.right - (parseFloat(style.scrollPaddingRight) || 0));

  container.scrollTo({
    left: container.scrollLeft + distance,
    behavior: smooth ? 'smooth' : 'auto',
  });
}

// 동작 줄이기 미설정 시 애니메이션 이동
function isSmoothScroll() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function FilterChipGroup({
  'aria-label': ariaLabel,
  items,
  value,
  onChange,
}: FilterChipGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // 포커스 이동 판정 대기 프레임
  const focusFrameRef = useRef(0);

  useDragScroll(containerRef);

  const reveal = (index: number, smooth: boolean) => {
    const container = containerRef.current;
    const chip = chipRefs.current[index];

    if (container && chip) revealChip(container, chip, smooth);
  };

  // 처음 표시 시 선택한 첫 칩
  const revealFirstSelected = useEffectEvent(() => {
    reveal(
      items.findIndex((item) => value.includes(item.value)),
      false,
    );
  });

  useEffect(() => {
    let isMounted = true;

    revealFirstSelected();
    // 웹폰트 적용 후 칩 너비 변경 반영
    document.fonts.ready.then(() => {
      if (isMounted) revealFirstSelected();
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // 언마운트 시 대기 중인 포커스 판정 취소
  useEffect(() => () => cancelAnimationFrame(focusFrameRef.current), []);

  const handleClick = (itemValue: string, index: number) => {
    onChange(
      value.includes(itemValue)
        ? value.filter((selected) => selected !== itemValue)
        : [...value, itemValue],
    );
    reveal(index, isSmoothScroll());
  };

  // 키보드 포커스 칩만 이동
  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const chip = event.target;

    cancelAnimationFrame(focusFrameRef.current);
    // 브라우저 기본 포커스 스크롤 이후 판정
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
      className={styles.group}
      onFocus={handleFocus}
    >
      {items.map((item, index) => (
        <FilterChip
          key={item.value}
          ref={(element) => {
            chipRefs.current[index] = element;
          }}
          label={item.label}
          selected={value.includes(item.value)}
          icon={item.icon}
          logo={item.logo}
          onClick={() => handleClick(item.value, index)}
        />
      ))}
    </div>
  );
}
