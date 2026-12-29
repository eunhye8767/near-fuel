// src/components/alert/Alert.tsx

'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type AnimationEvent,
  type MouseEvent,
} from 'react';
import { createPortal } from 'react-dom';
import BoxButton from '@/components/button/BoxButton';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import styles from './Alert.module.scss';

interface AlertProps {
  open: boolean;
  // 닫기 요청 콜백
  onClose: () => void;
  title: string;
  // 줄바꿈 \n
  description: string;
  onConfirm: () => void;
  closeLabel?: string;
  confirmLabel: string;
}

const subscribe = () => () => {};

export default function Alert({
  open,
  onClose,
  title,
  description,
  onConfirm,
  closeLabel = '닫기',
  confirmLabel,
}: AlertProps) {
  // 클라이언트 렌더링 여부
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isOpened = open && isClient;
  // 얼럿 마운트 여부
  const [isMounted, setIsMounted] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const confirmRef = useRef<HTMLElement>(null);
  // 딤 영역 mousedown 여부
  const isDimPressed = useRef(false);
  const titleId = useId();
  const descriptionId = useId();

  if (isOpened && !isMounted) setIsMounted(true);

  useScrollLock(isOpened);
  useEscapeKey(isOpened, onClose);
  useFocusTrap(isOpened, alertRef, confirmRef);

  useEffect(() => {
    const body = bodyRef.current;
    const content = descriptionRef.current;

    if (!isMounted || !body || !content) return;

    const observer = new ResizeObserver(() => {
      setIsScrollable(body.scrollHeight > body.clientHeight);
    });

    observer.observe(body);
    observer.observe(content);

    return () => observer.disconnect();
  }, [isMounted]);

  if (!isMounted) return null;

  const handleDimMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    isDimPressed.current = event.target === event.currentTarget;
  };

  const handleDimClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isDimPressed.current && event.target === event.currentTarget) onClose();
  };

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (!isOpened && event.target === event.currentTarget) setIsMounted(false);
  };

  const closingClass = !isOpened && styles['is-closing'];

  return createPortal(
    <div
      className={[styles.dim, closingClass].filter(Boolean).join(' ')}
      inert={!isOpened}
      onMouseDown={handleDimMouseDown}
      onClick={handleDimClick}
      onAnimationEnd={handleAnimationEnd}
    >
      <div
        ref={alertRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={[styles.alert, closingClass].filter(Boolean).join(' ')}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        </div>
        <div
          ref={bodyRef}
          tabIndex={isScrollable ? 0 : undefined}
          className={[styles.body, isScrollable && styles['is-scrollable']]
            .filter(Boolean)
            .join(' ')}
        >
          <p
            ref={descriptionRef}
            id={descriptionId}
            className={styles.description}
          >
            {description}
          </p>
        </div>
        <div className={styles.footer}>
          <BoxButton
            variant="secondary"
            className={styles.button}
            onClick={onClose}
          >
            {closeLabel}
          </BoxButton>
          <BoxButton
            ref={(element) => {
              confirmRef.current = element;
            }}
            className={styles.button}
            onClick={onConfirm}
          >
            {confirmLabel}
          </BoxButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}
