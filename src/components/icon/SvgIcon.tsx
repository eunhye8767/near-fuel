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
const LOGOS = import.meta.glob<SvgComponent>('./*.svg', {
  base: '../../assets/images/logo',
  import: 'default',
  eager: true,
});
const FOLDERS = { icon: ICONS, motion: MOTIONS, logo: LOGOS };

// 경로와 확장자 제외한 파일명 목록
function toNames(files: Record<string, SvgComponent>) {
  return Object.keys(files).map((path) => path.replace(/^\.\/|\.svg$/g, ''));
}

export const ICON_NAMES = toNames(ICONS);
export const LOGO_NAMES = toNames(LOGOS);

interface SvgIconProps extends HTMLAttributes<HTMLSpanElement> {
  // 파일명
  name: string;
  // 너비, 높이 px, 없으면 상속받은 --svgicon-size
  size?: number;
  // motion 폴더 사용
  motion?: boolean;
  // logo 폴더 사용
  logo?: boolean;
  // flex 부모 안 크기 유지
  noShrink?: boolean;
  // 추가 클래스
  className?: string;
}

export default function SvgIcon({
  name,
  size,
  motion = false,
  logo = false,
  noShrink = false,
  className,
  style,
  ...props
}: SvgIconProps) {
  const folder = motion ? 'motion' : logo ? 'logo' : 'icon';
  const Svg = FOLDERS[folder][`./${name}.svg`];

  if (!Svg) {
    // 파일명 오타 확인용
    if (process.env.NODE_ENV === 'development') {
      console.warn(`없는 아이콘: ${folder}/${name}`);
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
              '--svgicon-size': `${size / REM_ROOT}rem`,
            } as CSSProperties)
      }
      data-no-shrink={noShrink ? '' : undefined}
    >
      <Svg className={styles.graphic} />
    </span>
  );
}
