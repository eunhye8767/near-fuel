// src/components/tab/Tab.tsx

'use client';

import {
  useId,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react';
import { useDirection } from '@/hooks/useDirection';
import styles from './Tab.module.scss';

interface TabItem {
  value: string;
  label: string;
}

export interface TabHandle {
  // 선택한 탭으로 스크롤 없이 포커스 이동
  focus: () => void;
}

interface TabProps {
  items: TabItem[];
  // 선택한 탭 value
  value: string;
  onChange: (value: string) => void;
  'aria-label': string;
  // 탭 목록 오른쪽 버튼
  action?: ReactNode;
  // 루트 요소 추가 클래스
  className?: string;
  // 패널 추가 클래스
  panelClassName?: string;
  // 선택한 탭의 패널 내용
  children: ReactNode;
  ref?: Ref<TabHandle>;
}

// 키별 이동할 탭 index
const KEY_TARGETS: Record<string, (index: number, count: number) => number> = {
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  ArrowRight: (index, count) => (index + 1) % count,
  Home: () => 0,
  End: (_index, count) => count - 1,
};

export default function Tab({
  items,
  value,
  onChange,
  'aria-label': ariaLabel,
  action,
  className,
  panelClassName,
  children,
  ref,
}: TabProps) {
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // 선택한 탭 index, 기본값 첫 번째 탭
  const selectedIndex = Math.max(
    items.findIndex((item) => item.value === value),
    0,
  );
  const direction = useDirection(selectedIndex);

  useImperativeHandle(ref, () => ({
    focus: () => tabRefs.current[selectedIndex]?.focus({ preventScroll: true }),
  }));

  if (items.length === 0) return null;

  const panelId = `${id}-panel`;
  const getTabId = (index: number) => `${id}-tab-${index}`;

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const getTarget = KEY_TARGETS[event.key];

    if (!getTarget) return;

    event.preventDefault();

    const target = getTarget(index, items.length);

    tabRefs.current[target]?.focus();

    if (target !== index) onChange(items[target].value);
  };

  return (
    <div
      className={[styles.tab, className].filter(Boolean).join(' ')}
      style={
        {
          '--tab-count': items.length,
          '--tab-index': selectedIndex,
        } as CSSProperties
      }
    >
      <div className={styles.header}>
        <div role="tablist" aria-label={ariaLabel} className={styles.list}>
          <span
            aria-hidden="true"
            className={[styles.capsule, direction && styles[`is-${direction}`]]
              .filter(Boolean)
              .join(' ')}
          />
          {items.map((item, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                key={item.value}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={getTabId(index)}
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                className={[styles.item, isSelected && styles['is-selected']]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  if (!isSelected) onChange(item.value);
                }}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {action}
      </div>
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={getTabId(selectedIndex)}
        tabIndex={0}
        className={[styles.panel, panelClassName].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </div>
  );
}
