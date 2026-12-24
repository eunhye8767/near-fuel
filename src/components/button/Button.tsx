// src/components/button/Button.tsx

'use client';

import { useState, type MouseEvent } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonBaseProps {
  // default, primary, primaryText
  variant?: 'default' | 'primary' | 'primaryText';
  // s 높이 40, m 높이 48
  size?: 's' | 'm';
  // 모서리 full
  capsule?: boolean;
  // 왼쪽 아이콘 파일명
  iconLeft?: string;
  // 오른쪽 아이콘 파일명
  iconRight?: string;
  // 클릭 시 왼쪽 아이콘 1회 회전
  spinOnClick?: boolean;
}

export default function Button({
  variant = 'default',
  size = 'm',
  capsule = false,
  iconLeft,
  iconRight,
  spinOnClick = false,
  onClick,
  className,
  children,
  ...props
}: ButtonProps) {
  // 아이콘 key, 변경 시 회전 재시작
  const [spinCount, setSpinCount] = useState(0);

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    if (spinOnClick) setSpinCount((count) => count + 1);
    onClick?.(event);
  };

  return (
    <ButtonBase
      {...props}
      onClick={handleClick}
      data-variant={variant !== 'default' ? variant : undefined}
      data-size={size !== 'm' ? size : undefined}
      data-shape={capsule ? 'capsule' : undefined}
      className={[styles.button, className].filter(Boolean).join(' ')}
    >
      {iconLeft && (
        <SvgIcon
          key={spinCount}
          name={iconLeft}
          noShrink
          className={[styles.icon, spinCount > 0 && styles['is-playing']]
            .filter(Boolean)
            .join(' ')}
        />
      )}
      {children && <span className={styles.text}>{children}</span>}
      {iconRight && (
        <SvgIcon name={iconRight} noShrink className={styles.icon} />
      )}
    </ButtonBase>
  );
}
