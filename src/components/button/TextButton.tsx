// src/components/button/TextButton.tsx

import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './TextButton.module.scss';

interface TextButtonProps extends ButtonBaseProps {
  // 아이콘 파일명
  icon?: string;
}

export default function TextButton({
  icon,
  className,
  children,
  ...props
}: TextButtonProps) {
  return (
    <ButtonBase
      {...props}
      className={[styles['text-button'], className].filter(Boolean).join(' ')}
    >
      {icon && <SvgIcon name={icon} noShrink className={styles.icon} />}
      {children && <span className={styles.text}>{children}</span>}
    </ButtonBase>
  );
}
