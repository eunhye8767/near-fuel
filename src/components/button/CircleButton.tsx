// src/components/button/CircleButton.tsx

'use client';

import { useState, type MouseEvent } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import ButtonBase, { type ButtonBaseProps } from './ButtonBase';
import styles from './CircleButton.module.scss';

interface CircleButtonProps extends Omit<
  ButtonBaseProps,
  'aria-label' | 'children'
> {
  // 글자 없는 버튼 이름
  'aria-label': string;
  // 아이콘 파일명
  icon: string;
  bordered?: boolean;
  // 클릭 시 아이콘 1회 회전
  spinOnClick?: boolean;
}

export default function CircleButton({
  icon,
  bordered = false,
  spinOnClick = false,
  onClick,
  className,
  ...props
}: CircleButtonProps) {
  // 아이콘 key, 바뀌면 회전 처음부터 다시 시작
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
      data-bordered={bordered ? '' : undefined}
      className={[styles['circle-button'], className].filter(Boolean).join(' ')}
    >
      <SvgIcon
        key={spinCount}
        name={icon}
        className={styles.icon}
        data-spin={spinCount > 0 ? '' : undefined}
      />
    </ButtonBase>
  );
}
