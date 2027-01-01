// src/components/main/contact/ContactToast.tsx

'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { MutationStatus } from '@tanstack/react-query';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './ContactToast.module.scss';

interface ContactToastProps {
  // 전송 상태
  status: MutationStatus;
}

// 토스트 표시 시간 ms
const VISIBLE_DURATION = 4000;
// 전송 결과별 아이콘과 문구
const RESULTS = Object.freeze({
  success: { icon: 'check-line', text: '제안을 보냈습니다' },
  error: {
    icon: 'exclamation-line',
    text: '보내지 못했습니다. 다시 시도해 주세요',
  },
});

export default function ContactToast({ status }: ContactToastProps) {
  // 표시 시간 종료 여부
  const [isExpired, setIsExpired] = useState(false);
  const isPending = status === 'pending';
  const result =
    status === 'success' || status === 'error' ? RESULTS[status] : null;

  if (isPending && isExpired) setIsExpired(false);

  useEffect(() => {
    if (!result) return;

    const timer = window.setTimeout(() => setIsExpired(true), VISIBLE_DURATION);

    return () => window.clearTimeout(timer);
  }, [result]);

  return createPortal(
    <div role="status">
      {isPending && <span className="sr-only">보내는 중</span>}
      <div
        className={[styles.toast, result && !isExpired && styles['is-visible']]
          .filter(Boolean)
          .join(' ')}
        data-type={status === 'error' ? 'error' : undefined}
      >
        {result && (
          <>
            <span className={styles['icon-box']}>
              <SvgIcon name={result.icon} className={styles.icon} />
            </span>
            <p className={styles.text}>{result.text}</p>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
