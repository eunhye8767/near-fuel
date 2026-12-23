// src/components/button/TileButton.tsx

import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './TileButton.module.scss';

interface TileButtonProps extends ButtonBaseProps {
  // 아이콘 파일명
  icon: string;
}

export default function TileButton({
  icon,
  className,
  children,
  ...props
}: TileButtonProps) {
  return (
    <ButtonBase
      {...props}
      className={[styles['tile-button'], className].filter(Boolean).join(' ')}
    >
      <SvgIcon name={icon} noShrink className={styles.icon} />
      {children && <span className={styles.text}>{children}</span>}
    </ButtonBase>
  );
}
