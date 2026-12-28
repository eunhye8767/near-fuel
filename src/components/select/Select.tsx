// src/components/select/Select.tsx

'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Select.module.scss';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  // 선택 항목 이름
  label: string;
  options: SelectOption[];
  // 선택한 option value
  value: string;
  onChange: (value: string) => void;
  // 최상위 추가 클래스
  className?: string;
}

// 닫힘 상태에서 선택 항목으로 여는 키
const OPEN_KEYS = Object.freeze(['Enter', ' ', 'ArrowDown', 'ArrowUp']);

// 입력한 글자로 시작하는 다음 항목 index, 없으면 -1
function findByChar(
  options: SelectOption[],
  event: KeyboardEvent<HTMLButtonElement>,
  from: number,
) {
  const { key, altKey, ctrlKey, metaKey } = event;

  if (key.length !== 1 || key === ' ' || altKey || ctrlKey || metaKey) {
    return -1;
  }

  const char = key.toLowerCase();

  for (let step = 1; step <= options.length; step += 1) {
    const index = (from + step) % options.length;

    if (options[index].label.toLowerCase().startsWith(char)) return index;
  }

  return -1;
}

export default function Select({
  label,
  options,
  value,
  onChange,
  className,
}: SelectProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpened, setIsOpened] = useState(false);
  // 키보드 커서 항목 index
  const [cursor, setCursor] = useState(0);
  // 키보드 조작 시 커서 배경 표시
  const [isCursorShown, setIsCursorShown] = useState(false);
  // 일치하는 value가 없으면 첫 항목
  const selectedIndex = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  );

  // 바깥 pointerdown 시 선택 변경 없이 닫기
  useEffect(() => {
    if (!isOpened) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpened(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpened]);

  if (options.length === 0) return null;

  const listId = `${id}-listbox`;
  const lastIndex = options.length - 1;
  const getOptionId = (index: number) => `${id}-option-${index}`;

  const open = (index: number, isKeyboard: boolean) => {
    setCursor(index);
    setIsCursorShown(isKeyboard);
    setIsOpened(true);
  };

  const moveCursor = (index: number) => {
    setCursor(index);
    setIsCursorShown(true);
  };

  const select = (index: number) => {
    setIsOpened(false);

    if (options[index].value !== value) onChange(options[index].value);
  };

  const handleClosedKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key, altKey } = event;

    if (key === 'Home' || key === 'End') {
      event.preventDefault();
      open(key === 'Home' ? 0 : lastIndex, true);
      return;
    }

    if (OPEN_KEYS.includes(key) && !(altKey && key === 'ArrowUp')) {
      event.preventDefault();
      open(selectedIndex, true);
      return;
    }

    const matched = findByChar(options, event, selectedIndex);

    if (matched !== -1) {
      event.preventDefault();
      open(matched, true);
    }
  };

  const handleOpenedKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key, altKey } = event;

    // 기본 포커스 이동 유지
    if (key === 'Tab') {
      select(cursor);
      return;
    }

    if (key === 'Enter' || key === ' ' || (altKey && key === 'ArrowUp')) {
      event.preventDefault();
      select(cursor);
      return;
    }

    if (key === 'Escape') {
      event.preventDefault();
      setIsOpened(false);
      return;
    }

    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();

      if (!altKey) {
        moveCursor(
          key === 'ArrowDown'
            ? Math.min(cursor + 1, lastIndex)
            : Math.max(cursor - 1, 0),
        );
      }
      return;
    }

    if (key === 'Home' || key === 'End') {
      event.preventDefault();
      moveCursor(key === 'Home' ? 0 : lastIndex);
      return;
    }

    const matched = findByChar(options, event, cursor);

    if (matched !== -1) {
      event.preventDefault();
      moveCursor(matched);
    }
  };

  // Space keyup 클릭 방지
  const handleKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === ' ') event.preventDefault();
  };

  const handleTriggerClick = () => {
    if (isOpened) {
      setIsOpened(false);
    } else {
      open(selectedIndex, false);
    }

    // 클릭 시 포커스를 주지 않는 브라우저 대응
    triggerRef.current?.focus();
  };

  // 항목 누를 때 트리거 포커스 유지
  const handleListMouseDown = (event: MouseEvent<HTMLUListElement>) => {
    event.preventDefault();
  };

  const handleOptionClick = (index: number) => {
    select(index);
    triggerRef.current?.focus();
  };

  const selected = options[selectedIndex];
  const openedClass = isOpened && styles['is-opened'];

  return (
    <div
      ref={rootRef}
      className={[styles.select, className].filter(Boolean).join(' ')}
    >
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpened}
        aria-controls={listId}
        aria-activedescendant={isOpened ? getOptionId(cursor) : undefined}
        aria-label={`${label} ${selected.label}, ${label} 변경`}
        className={styles.trigger}
        onClick={handleTriggerClick}
        onKeyDown={isOpened ? handleOpenedKeyDown : handleClosedKeyDown}
        onKeyUp={handleKeyUp}
      >
        <span className={styles.label}>{selected.label}</span>
        <SvgIcon
          name="chevron-down-bold"
          noShrink
          className={[styles.arrow, openedClass].filter(Boolean).join(' ')}
        />
      </button>
      <ul
        id={listId}
        role="listbox"
        aria-label={label}
        className={[styles.list, openedClass].filter(Boolean).join(' ')}
        onMouseDown={handleListMouseDown}
      >
        {options.map((option, index) => {
          const isSelected = index === selectedIndex;

          return (
            <li
              key={option.value}
              id={getOptionId(index)}
              role="option"
              aria-selected={isSelected}
              className={[
                styles.option,
                isCursorShown && index === cursor && styles['is-active'],
                isSelected && styles['is-selected'],
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleOptionClick(index)}
            >
              <span className={styles.item}>
                <span className={styles.text}>{option.label}</span>
                {isSelected && (
                  <SvgIcon
                    name="check-bold"
                    noShrink
                    className={styles.check}
                  />
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
