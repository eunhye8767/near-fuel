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
    const title = titleRef.current;

    if (!title) return;

    // 화면 표시 여부
    let isVisible = false;
    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 스크롤 위치를 --hero-scroll-y로 지정
    const updateScrollY = () => {
      frame = 0;
      title.style.setProperty(
        '--hero-scroll-y',
        `${Math.max(window.scrollY, 0)}px`,
      );
    };
    // 화면 표시 중 다음 프레임 스크롤 위치 지정 예약
    const scheduleUpdate = () => {
      if (!isVisible || frame) return;

      frame = window.requestAnimationFrame(updateScrollY);
    };
    // 화면 표시 여부에 따른 재생 상태 전환
    const observer = new IntersectionObserver((entries) => {
      // 가장 최근 교차 상태
      const entry = entries.at(-1);

      if (!entry) return;

      isVisible = entry.isIntersecting;
      setIsPlaying(isVisible);
      scheduleUpdate();
    });

    observer.observe(title);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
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
