// src/components/button/TextButton.tsx

import type { ReactNode } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './TextButton.module.scss';

const ICON = 'my-location-line';

interface TextButtonProps extends ButtonBaseProps {
  children: ReactNode;
}

export default function TextButton({
  className,
  children,
  ...props
}: TextButtonProps) {
  return (
    <ButtonBase
      {...props}
      className={[styles['text-button'], className].filter(Boolean).join(' ')}
    >
      <SvgIcon name={ICON} noShrink className={styles.icon} />
      <span className={styles.text}>{children}</span>
    </ButtonBase>
  );
}
