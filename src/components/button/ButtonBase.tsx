// src/components/button/ButtonBase.tsx

import type {
  HTMLAttributeAnchorTarget,
  MouseEventHandler,
  ReactNode,
  RefCallback,
} from 'react';

const NEW_WINDOW_TEXT = '새 창 열림';

export interface ButtonBaseProps {
  // 링크 주소, 있으면 a 태그
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  // button 태그 전용
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  'aria-label'?: string;
  className?: string;
  children?: ReactNode;
  ref?: RefCallback<HTMLElement>;
  // CSS 어트리뷰트 셀렉터용
  [key: `data-${string}`]: string | undefined;
}

// 버튼 4종 공통 태그 선택, 새 창 안내
export default function ButtonBase({
  href,
  target,
  disabled,
  onClick,
  'aria-label': ariaLabel,
  className,
  children,
  ...dataProps
}: ButtonBaseProps) {
  const isNewWindow = Boolean(href) && target === '_blank';
  const label =
    ariaLabel && isNewWindow ? `${ariaLabel} ${NEW_WINDOW_TEXT}` : ariaLabel;
  const content = (
    <>
      {children}
      {isNewWindow && !ariaLabel && (
        <span className="sr-only">{NEW_WINDOW_TEXT}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        {...dataProps}
        href={href}
        target={target}
        rel={isNewWindow ? 'noopener noreferrer' : undefined}
        aria-label={label}
        className={className}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...dataProps}
      type="button"
      disabled={disabled}
      aria-label={label}
      className={className}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
