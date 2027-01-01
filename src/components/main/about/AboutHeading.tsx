// src/components/main/about/AboutHeading.tsx

'use client';

import Image from 'next/image';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import profile from '@/assets/images/main/profile.jpg';
import WriteAbout from '@/assets/images/motion/write-about.svg';
import WriteMe from '@/assets/images/motion/write-me.svg';
import { IMAGE_WIDTH } from '@/constants/image-width';
import styles from './About.module.scss';

// 사진 srcset 선택 기준 너비
const PHOTO_SIZES = `(min-width: ${IMAGE_WIDTH.photo.maxScreen}px) ${IMAGE_WIDTH.photo.max}px, ${IMAGE_WIDTH.photo.viewport}vw`;
// 글씨 애니메이션을 시작하는 스크롤 진행값
const WRITING_PROGRESS = 0.95;
const SELECTOR = Object.freeze({ section: 'section', writingPath: 'path' });

interface AboutHeadingProps {
  // 글씨 완료 시 실행
  onWritten: () => void;
}

export default function AboutHeading({ onWritten }: AboutHeadingProps) {
  // 제목 영역
  const headingRef = useRef<HTMLDivElement>(null);
  // 사진
  const photoRef = useRef<HTMLImageElement>(null);
  // 제목 h2
  const titleRef = useRef<HTMLHeadingElement>(null);
  // 글씨 애니메이션 시작 여부
  const [isWriting, setIsWriting] = useState(false);
  // 글씨 전체 표시 여부
  const [isWritten, setIsWritten] = useState(false);
  const handleWritten = useEffectEvent(onWritten);

  useEffect(() => {
    const heading = headingRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    const section = heading?.closest(SELECTOR.section);

    if (!heading || !photo || !title || !section) return;

    // 동작 줄이기 설정
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // 마지막으로 써지는 path
    const lastPath = [...title.querySelectorAll(SELECTOR.writingPath)].at(-1);
    // 글씨 완료 전달 여부
    let isNotified = false;
    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 글씨 완료를 한 번만 전달
    const finishWriting = () => {
      if (isNotified) return;

      isNotified = true;
      handleWritten();
    };
    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.target !== lastPath) return;

      setIsWritten(true);
      finishWriting();
    };
    // 배경 경계선 위치 기준 스크롤 진행값
    const getProgress = () => {
      const photoHalf = photo.offsetHeight / 2;
      const marginTop = parseFloat(getComputedStyle(section).marginTop);
      const center = marginTop * -1 - photoHalf;
      const edge = heading.getBoundingClientRect().top + photoHalf;

      return Math.min(Math.max((center * 2 - edge) / center, 0), 1);
    };
    // 제목의 화면 표시 여부
    const isTitleVisible = () => {
      const { top, bottom } = title.getBoundingClientRect();

      return Math.min(bottom, window.innerHeight) - Math.max(top, 0) >= 1;
    };
    // 사진과 이름의 남은 거리 비율 지정, 글씨 애니메이션 시작
    const updateMotion = () => {
      const progress = reducedMotion.matches ? 1 : getProgress();
      const wait = 1 - progress * progress * (3 - 2 * progress);

      frame = 0;

      // 동작 줄이기로 전체 표시된 글씨 유지
      if (reducedMotion.matches) setIsWritten(true);
      else if (progress >= WRITING_PROGRESS && isTitleVisible()) {
        setIsWriting(true);
      }

      // 화면 위로 지나간 제목의 글씨 완료 처리
      if (title.getBoundingClientRect().bottom <= 0) finishWriting();

      heading.style.setProperty('--about-photo-wait', `${wait}`);
    };
    // 다음 프레임 계산 예약
    const scheduleUpdate = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(updateMotion);
    };

    scheduleUpdate();
    title.addEventListener('animationend', handleAnimationEnd);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    reducedMotion.addEventListener('change', scheduleUpdate);

    return () => {
      title.removeEventListener('animationend', handleAnimationEnd);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      reducedMotion.removeEventListener('change', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={headingRef} className={styles.heading}>
      <p className={styles.name} aria-hidden="true">
        LEE EUN HYE
      </p>
      <Image
        ref={photoRef}
        className={styles.photo}
        src={profile}
        alt="이은혜 사진"
        sizes={PHOTO_SIZES}
      />
      <h2
        ref={titleRef}
        className={[
          styles.title,
          isWriting && !isWritten && styles['is-writing'],
          isWritten && styles['is-written'],
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span className="sr-only">About me</span>
        <WriteAbout className={styles['about-writing']} aria-hidden="true" />
        <WriteMe className={styles['me-writing']} aria-hidden="true" />
      </h2>
    </div>
  );
}
