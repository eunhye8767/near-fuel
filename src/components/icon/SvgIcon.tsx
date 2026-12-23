// src/components/icon/SvgIcon.tsx

import type { CSSProperties, FC, HTMLAttributes, SVGProps } from 'react';
import styles from './SvgIcon.module.scss';

type SvgComponent = FC<SVGProps<SVGSVGElement>>;

// fn.rem 루트 기준 px
const REM_ROOT = 16;

// 폴더 일괄 로드
const ICONS = import.meta.glob<SvgComponent>('./*.svg', {
  base: '../../assets/images/icon',
  import: 'default',
  eager: true,
});
const MOTIONS = import.meta.glob<SvgComponent>('./*.svg', {
  base: '../../assets/images/motion',
  import: 'default',
  eager: true,
});

interface SvgIconProps extends HTMLAttributes<HTMLSpanElement> {
  // 파일명
  name: string;
  // 너비, 높이 px, 없으면 상속받은 --svg-icon-size
  size?: number;
  // motion 폴더 사용
  motion?: boolean;
  // flex 부모 안 크기 유지
  noShrink?: boolean;
  // 추가 클래스
  className?: string;
}

export default function SvgIcon({
  name,
  size,
  motion = false,
  noShrink = false,
  className,
  style,
  ...props
}: SvgIconProps) {
  const Svg = (motion ? MOTIONS : ICONS)[`./${name}.svg`];

  if (!Svg) {
    // 파일명 오타 확인용
    if (process.env.NODE_ENV === 'development') {
      console.warn(`없는 아이콘: ${motion ? 'motion' : 'icon'}/${name}`);
    }

    return null;
  }

  return (
    <span
      aria-hidden="true"
      {...props}
      className={[styles.svg, className].filter(Boolean).join(' ')}
      style={
        size === undefined
          ? style
          : ({
              ...style,
              '--svg-icon-size': `${size / REM_ROOT}rem`,
            } as CSSProperties)
      }
      data-no-shrink={noShrink ? '' : undefined}
    >
      <Svg />
    </span>
  );
}
