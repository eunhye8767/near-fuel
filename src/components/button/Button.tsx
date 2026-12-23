// src/components/button/Button.tsx

import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonBaseProps {
  // default 회색, primary 파란색 강조
  variant?: 'default' | 'primary';
  // 아이콘 파일명
  icon?: string;
  iconPosition?: 'left' | 'right';
}

export default function Button({
  variant = 'default',
  icon,
  iconPosition = 'left',
  className,
  children,
  ...props
}: ButtonProps) {
  const iconNode = icon ? (
    <SvgIcon name={icon} noShrink className={styles.icon} />
  ) : null;

  return (
    <ButtonBase
      {...props}
      className={[
        styles.button,
        variant === 'primary' && styles.primary,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {iconPosition === 'left' && iconNode}
      {children && <span className={styles.text}>{children}</span>}
      {iconPosition === 'right' && iconNode}
    </ButtonBase>
  );
}
