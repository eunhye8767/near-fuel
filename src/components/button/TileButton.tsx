// src/components/button/TileButton.tsx

import type { ReactNode } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './TileButton.module.scss';

const ICON = 'send-line';

interface TileButtonProps extends ButtonBaseProps {
  children: ReactNode;
}

export default function TileButton({
  className,
  children,
  ...props
}: TileButtonProps) {
  return (
    <ButtonBase
      {...props}
      className={[styles['tile-button'], className].filter(Boolean).join(' ')}
    >
      <SvgIcon name={ICON} noShrink className={styles.icon} />
      <span className={styles.text}>{children}</span>
    </ButtonBase>
  );
}
