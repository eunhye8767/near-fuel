// src/components/main/hero/Hero.tsx

import Image from 'next/image';
import editor from '@/assets/images/main/editor.png';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Hero.module.scss';

// 코드 창 최대 너비 px
const EDITOR_MAX_WIDTH = 1280;
// 코드 창 너비의 화면 너비 비율 vw
const EDITOR_VIEWPORT_WIDTH = 90;
// 코드 창이 최대 너비에 도달하는 화면 너비 px
const EDITOR_MAX_SCREEN = Math.ceil(
  (EDITOR_MAX_WIDTH * 100) / EDITOR_VIEWPORT_WIDTH,
);
// 코드 창 srcset 선택 기준 너비
const EDITOR_SIZES = `(min-width: ${EDITOR_MAX_SCREEN}px) ${EDITOR_MAX_WIDTH}px, ${EDITOR_VIEWPORT_WIDTH}vw`;

export default function Hero() {
  return (
    <section>
      <div className={styles.visual}>
        <h1 className={styles.title}>
          <span className={styles.design}>DESIGN</span> <span>INTO</span>{' '}
          <span>CODE</span>
          <SvgIcon name="title-brace" motion className={styles.brace} />
          <SvgIcon name="title-tag" motion className={styles.tag} />
        </h1>
      </div>
      <Image
        className={styles.editor}
        src={editor}
        alt=""
        sizes={EDITOR_SIZES}
        preload
      />
    </section>
  );
}
