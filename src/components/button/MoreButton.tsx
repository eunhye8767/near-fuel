// src/components/button/MoreButton.tsx

import type { ReactNode } from 'react';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './MoreButton.module.scss';

interface MoreButtonProps extends ButtonBaseProps {
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  children: ReactNode;
}

export default function MoreButton({
  className,
  children,
  ...props
}: MoreButtonProps) {
  return (
    <ButtonBase
      {...props}
      className={[styles['more-button'], className].filter(Boolean).join(' ')}
    >
      <span className={styles.text}>{children}</span>
    </ButtonBase>
  );
}
