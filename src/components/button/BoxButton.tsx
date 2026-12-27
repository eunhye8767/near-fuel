// src/components/button/BoxButton.tsx

import type { ReactNode } from 'react';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './BoxButton.module.scss';

interface BoxButtonProps extends ButtonBaseProps {
  // primary 파랑, secondary 회색
  variant?: 'primary' | 'secondary';
  // m 높이 48, s 높이 40
  size?: 'm' | 's';
  children: ReactNode;
}

export default function BoxButton({
  variant = 'primary',
  size = 'm',
  className,
  children,
  ...props
}: BoxButtonProps) {
  return (
    <ButtonBase
      {...props}
      data-variant={variant !== 'primary' ? variant : undefined}
      data-size={size !== 'm' ? size : undefined}
      className={[styles['box-button'], className].filter(Boolean).join(' ')}
    >
      <span className={styles.text}>{children}</span>
    </ButtonBase>
  );
}
