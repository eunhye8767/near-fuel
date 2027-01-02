// src/components/main/hero/HeroTitle.tsx

'use client';

import { useEffect, useRef, useState } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Hero.module.scss';

export default function HeroTitle() {
  // 제목 h1
  const titleRef = useRef<HTMLHeadingElement>(null);
  // 등장 애니메이션 재생 여부
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // 제목 영역
    const visual = titleRef.current?.parentElement;

    if (!visual) return;

    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 스크롤 위치에 따른 재생 상태 전환
    const updatePlaying = () => {
      frame = 0;
      setIsPlaying(window.scrollY < visual.offsetHeight);
    };
    // 다음 프레임 재생 상태 갱신 예약
    const scheduleUpdate = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(updatePlaying);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h1
      ref={titleRef}
      className={[styles.title, isPlaying && styles['is-playing']]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={styles.design}>DESIGN</span> <span>INTO</span>{' '}
      <span>CODE</span>
      <SvgIcon name="title-brace" motion className={styles.brace} />
      <SvgIcon name="title-tag" motion className={styles.tag} />
    </h1>
  );
}
