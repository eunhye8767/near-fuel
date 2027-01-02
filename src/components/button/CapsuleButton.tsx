// src/components/button/CapsuleButton.tsx

'use client';

import { useState, type MouseEvent } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './CapsuleButton.module.scss';

const VARIANTS = {
  address: {
    icon: 'map-pin-line',
    iconRight: 'chevron-down-line',
    spin: false,
    label: (address: string) => `현재 기준 위치 ${address}, 위치 검색`,
  },
  refresh: { icon: 'refresh-line', spin: true },
} as const;

interface CapsuleButtonProps extends ButtonBaseProps {
  // address 주소, refresh 이 위치에서 다시 찾기
  variant?: 'address' | 'refresh';
  children: string;
}

export default function CapsuleButton({
  variant = 'address',
  onClick,
  'aria-label': ariaLabel,
  className,
  children,
  ...props
}: CapsuleButtonProps) {
  const config = VARIANTS[variant];
  // 아이콘 애니메이션 재실행용 key
  const [spinCount, setSpinCount] = useState(0);

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    if (config.spin) setSpinCount((count) => count + 1);
    onClick?.(event);
  };

  return (
    <ButtonBase
      {...props}
      aria-label={
        ariaLabel ?? ('label' in config ? config.label(children) : undefined)
      }
      onClick={handleClick}
      data-variant={variant !== 'address' ? variant : undefined}
      className={[styles['capsule-button'], className]
        .filter(Boolean)
        .join(' ')}
    >
      <SvgIcon
        key={spinCount}
        name={config.icon}
        noShrink
        className={[styles.icon, spinCount > 0 && styles['is-playing']]
          .filter(Boolean)
          .join(' ')}
      />
      <span className={styles.text}>{children}</span>
      {'iconRight' in config && (
        <SvgIcon name={config.iconRight} noShrink className={styles.icon} />
      )}
    </ButtonBase>
  );
}
