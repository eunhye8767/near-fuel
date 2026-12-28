// src/components/button/ButtonBase.tsx

import type {
  HTMLAttributeAnchorTarget,
  MouseEventHandler,
  ReactNode,
  RefCallback,
} from 'react';

const NEW_WINDOW_TEXT = '새 창 열림';

export interface ButtonBaseProps {
  // 출력 태그, 기본 button
  as?: 'button' | 'a';
  // 링크 주소
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  // href 미입력 시 비활성 처리
  disabled?: boolean;
  // disabled와 동일 처리
  'aria-disabled'?: boolean | 'true' | 'false';
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  'aria-label'?: string;
  className?: string;
  children?: ReactNode;
  ref?: RefCallback<HTMLElement>;
  // CSS 어트리뷰트 셀렉터용
  [key: `data-${string}`]: string | undefined;
}

// 공통 태그 선택, 새 창 안내
export default function ButtonBase({
  as = 'button',
  href,
  target,
  disabled,
  'aria-disabled': ariaDisabled,
  onClick,
  'aria-label': ariaLabel,
  className,
  children,
  ...dataProps
}: ButtonBaseProps) {
  const isDisabled =
    disabled || ariaDisabled === true || ariaDisabled === 'true';
  const isNewWindow =
    as === 'a' && Boolean(href) && target === '_blank' && !isDisabled;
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

  if (as === 'button') {
    return (
      <button
        {...dataProps}
        type="button"
        disabled={isDisabled}
        aria-label={label}
        className={className}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  const isLinkDisabled = !href || isDisabled;
  const linkProps = isLinkDisabled
    ? ({ role: 'link', 'aria-disabled': 'true' } as const)
    : {
        href,
        target,
        rel: isNewWindow ? 'noopener noreferrer' : undefined,
        onClick,
      };

  return (
    <a {...dataProps} {...linkProps} aria-label={label} className={className}>
      {content}
    </a>
  );
}
