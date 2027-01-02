// src/components/button/CircleButton.tsx

'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './CircleButton.module.scss';

interface CircleButtonProps extends Omit<
  ButtonBaseProps,
  'aria-label' | 'children'
> {
  // 스크린 리더용 버튼 이름
  'aria-label': string;
  // 아이콘 파일명
  icon: string;
  // 테두리 표시 여부
  bordered?: boolean;
  // 클릭 시 아이콘 회전 여부
  refresh?: boolean;
  // 아이콘 대신 표시할 내용
  children?: ReactNode;
}

export default function CircleButton({
  icon,
  bordered = false,
  refresh = false,
  children,
  onClick,
  className,
  ...props
}: CircleButtonProps) {
  // 아이콘 애니메이션 재실행용 key
  const [spinCount, setSpinCount] = useState(0);

  // 아이콘을 다시 표시할 때 회전 방지
  if (children && spinCount > 0) setSpinCount(0);

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    if (refresh) setSpinCount((count) => count + 1);
    onClick?.(event);
  };

  return (
    <ButtonBase
      {...props}
      onClick={handleClick}
      data-bordered={bordered ? '' : undefined}
      className={[styles['circle-button'], className].filter(Boolean).join(' ')}
    >
      {children || (
        <SvgIcon
          key={spinCount}
          name={icon}
          noShrink
          className={[styles.icon, spinCount > 0 && styles['is-playing']]
            .filter(Boolean)
            .join(' ')}
        />
      )}
    </ButtonBase>
  );
}
