// src/app/guide/_components/CopyButton.tsx

'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './CopyButton.module.scss';

const TOAST_MS = 2000;

type ShowToast = (label: string, text: string) => void;

const ToastContext = createContext<ShowToast>(() => {});

interface CopyButtonProps {
  label: string;
  url: string;
  disabled?: boolean;
}

export function CopyToast({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState({ label: '', text: '' });
  // 사라지는 동안 문구 유지용 노출 상태 분리
  const [isVisible, setIsVisible] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const showToast: ShowToast = (label, text) => {
    window.clearTimeout(timer.current);
    setToast({ label, text });
    setIsVisible(true);
    timer.current = window.setTimeout(() => setIsVisible(false), TOAST_MS);
  };

  return (
    <ToastContext value={showToast}>
      {children}

      <div role="status">
        <p className={styles.toast} data-visible={isVisible ? '' : undefined}>
          <span>{toast.label}</span>
          <strong>{toast.text}</strong>
        </p>
      </div>
    </ToastContext>
  );
}

export default function CopyButton({ label, url, disabled }: CopyButtonProps) {
  const showToast = useContext(ToastContext);

  const copyUrl = async () => {
    try {
      // 현재 접속 도메인 기준 전체 URL
      const { href } = new URL(url, window.location.origin);

      await navigator.clipboard.writeText(href);
      showToast(label, 'URL이 복사되었습니다.');
    } catch {
      showToast(label, '복사에 실패했습니다.');
    }
  };

  return (
    <button
      type="button"
      className={styles.copy}
      disabled={disabled}
      aria-label={`${label} URL 복사`}
      onClick={copyUrl}
    >
      <SvgIcon name="copy-line" />
    </button>
  );
}
