// src/components/main/hero/Hero.tsx

import Image from 'next/image';
import { Fragment } from 'react';
import editor from '@/assets/images/main/editor.png';
import { IMAGE_WIDTH } from '@/constants/image-width';
import styles from './Hero.module.scss';
import HeroTitle from './HeroTitle';

// 코드 창이 최대 너비에 도달하는 화면 너비 px
const EDITOR_MAX_SCREEN = Math.ceil(
  (IMAGE_WIDTH.editor.max * 100) / IMAGE_WIDTH.editor.viewport,
);
// 코드 창 srcset 선택 기준 너비
const EDITOR_SIZES = `(min-width: ${EDITOR_MAX_SCREEN}px) ${IMAGE_WIDTH.editor.max}px, ${IMAGE_WIDTH.editor.viewport}vw`;
// 문구 줄별 왼쪽, 오른쪽 단어
const PHRASE_LINES = Object.freeze([
  [{ text: '디자인과' }, { text: '구현의' }],
  [{ text: '간극을' }, { text: '좁히는' }],
  [{ text: 'UI 개발자' }, { text: '이은혜', isName: true }],
]);

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.visual}>
        <HeroTitle />
      </div>
      <Image
        className={styles.editor}
        src={editor}
        alt=""
        sizes={EDITOR_SIZES}
        preload
      />
      <p className={styles.phrase}>
        {PHRASE_LINES.map((line, lineIndex) => (
          <Fragment key={line[0].text}>
            {lineIndex > 0 && ' '}
            <span className={styles.line}>
              {line.map((word, wordIndex) => (
                <Fragment key={word.text}>
                  {wordIndex > 0 && ' '}
                  <span
                    className={[styles.word, word.isName && styles.name]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {word.text}
                  </span>
                </Fragment>
              ))}
            </span>
          </Fragment>
        ))}
      </p>
    </section>
  );
}
