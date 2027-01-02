// src/components/main/hero/HeroEditor.tsx

'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef } from 'react';
import editorImage from '@/assets/images/main/editor.png';
import { IMAGE_WIDTH } from '@/constants/image-width';
import styles from './Hero.module.scss';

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
// 진행값이 목표값을 따라가는 시간 기준 ms
const FOLLOW_DURATION = 140;
// 한 프레임에 반영하는 최대 경과 시간 ms
const MAX_ELAPSED = 50;
// 진행값을 목표값으로 맞추는 최소 차이
const MIN_GAP = 0.0005;
// 목표값과 진행값의 최대 차이
const MAX_GAP = 0.15;
// 목표값으로 바로 변경하는 차이 기준
const JUMP_GAP = 1;
// 글자 크기 대비 줄 위아래 여백 비율
const LINE_INSET_RATIO = 0.33;
// 글자 크기 대비 문구가 벌어지는 구간 비율
const SPREAD_RANGE_RATIO = 0.9;

// 최솟값과 최댓값 사이로 제한
function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function HeroEditor() {
  // 코드 창 고정 영역
  const layerRef = useRef<HTMLDivElement>(null);
  // 문구 스크롤 영역
  const phraseRef = useRef<HTMLDivElement>(null);
  // 코드 창
  const editorRef = useRef<HTMLDivElement>(null);
  // 문구 줄 목록
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const layer = layerRef.current;
    const phrase = phraseRef.current;
    const editor = editorRef.current;
    const lines = lineRefs.current.filter((line) => line !== null);

    if (!layer || !phrase || !editor) return;

    // 동작 줄이기 설정
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // 현재 진행값
    let progress = 0;
    // 이전 프레임 시각 ms
    let previousTime = 0;
    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 스크롤 위치 기준 진행 목표값
    const getTarget = () => {
      const scrollY = Math.max(window.scrollY, 0);
      // 문구 스크롤 영역이 화면 맨 위에 닿는 스크롤 위치
      const start = phrase.getBoundingClientRect().top + window.scrollY;

      if (scrollY < start) return scrollY / start;

      return 1 + clamp((scrollY - start) / phrase.offsetHeight, 0, 1);
    };
    // 코드 창과의 거리에 따른 줄의 벌어짐 비율
    const getSpread = (line: HTMLSpanElement) => {
      const word = line.firstElementChild;

      if (!word || reducedMotion.matches) return 0;

      const layerRect = layer.getBoundingClientRect();
      const lineRect = line.getBoundingClientRect();
      const center = layerRect.top + layerRect.height / 2;
      const halfHeight = editor.offsetHeight / 2;
      const fontSize = parseFloat(getComputedStyle(word).fontSize);
      const inset = fontSize * LINE_INSET_RATIO;
      const range = fontSize * SPREAD_RANGE_RATIO;
      // 코드 창 하단이나 상단에서 떨어진 거리 px
      const distance = Math.max(
        lineRect.top + inset - (center + halfHeight),
        center - halfHeight - (lineRect.bottom - inset),
      );
      const ratio = clamp(1 - distance / range, 0, 1);

      return ratio * ratio * (3 - 2 * ratio);
    };
    // 진행값과 줄별 벌어짐을 CSS 변수로 지정
    const applyProgress = () => {
      [layer, phrase].forEach(({ style }) => {
        style.setProperty('--hero-editor-progress', `${progress}`);
      });
      lines.map(getSpread).forEach((spread, index) => {
        lines[index].style.setProperty('--hero-line-spread', `${spread}`);
      });
    };
    // 목표값에 도달할 때까지 진행값 갱신
    const followTarget = () => {
      const target = getTarget();
      const time = performance.now();
      const elapsed = Math.min(time - previousTime, MAX_ELAPSED);
      const gap = target - progress;

      previousTime = time;
      progress += gap * (1 - Math.exp(-elapsed / FOLLOW_DURATION));
      progress = clamp(progress, target - MAX_GAP, target + MAX_GAP);

      if (Math.abs(gap) > JUMP_GAP || Math.abs(target - progress) < MIN_GAP) {
        progress = target;
      }

      applyProgress();
      frame =
        progress === target ? 0 : window.requestAnimationFrame(followTarget);
    };
    // 다음 프레임 진행값 갱신 예약
    const scheduleFollow = () => {
      if (reducedMotion.matches || frame) return;

      previousTime = performance.now();
      frame = window.requestAnimationFrame(followTarget);
    };
    // 진행값을 목표값으로 바로 변경
    const resetProgress = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      progress = reducedMotion.matches ? 0 : getTarget();
      applyProgress();
    };
    // 고정 영역 크기 변경 시 진행값 변경
    const observer = new ResizeObserver(resetProgress);

    observer.observe(layer);
    window.addEventListener('scroll', scheduleFollow, { passive: true });
    reducedMotion.addEventListener('change', resetProgress);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleFollow);
      reducedMotion.removeEventListener('change', resetProgress);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className={styles['phrase-background']} />
      <div ref={layerRef} className={styles['editor-layer']}>
        <div ref={editorRef} className={styles.editor}>
          <Image
            className={styles['editor-image']}
            src={editorImage}
            alt=""
            sizes={EDITOR_SIZES}
            preload
          />
        </div>
      </div>
      <div ref={phraseRef} className={styles['phrase-layer']}>
        <p className={styles.phrase}>
          {PHRASE_LINES.map((line, lineIndex) => (
            <Fragment key={line[0].text}>
              {lineIndex > 0 && ' '}
              <span
                ref={(node) => {
                  lineRefs.current[lineIndex] = node;
                }}
                className={styles.line}
              >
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
      </div>
    </>
  );
}
