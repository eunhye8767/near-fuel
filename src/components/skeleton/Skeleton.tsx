// src/components/skeleton/Skeleton.tsx

'use client';

import {
  useState,
  useSyncExternalStore,
  type AnimationEvent,
  type ReactNode,
} from 'react';
import styles from './Skeleton.module.scss';

interface SkeletonProps {
  loading: boolean;
  // 스켈레톤으로 표시할 내용, 전역 .skeleton 클래스 사용
  fallback: ReactNode;
  children: ReactNode;
  className?: string;
}

// loading 스켈레톤 노출, leaving 스켈레톤 해제 중, done 스켈레톤 종료
type Phase = 'loading' | 'leaving' | 'done';

// global.scss .skeleton의 keyframes 이름
const SHINE_NAME = 'skeleton';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);

  query.addEventListener('change', onChange);

  return () => query.removeEventListener('change', onChange);
}

export default function Skeleton({
  loading,
  fallback,
  children,
  className,
}: SkeletonProps) {
  const [phase, setPhase] = useState<Phase>(loading ? 'loading' : 'done');
  const isReducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  if (loading && phase !== 'loading') setPhase('loading');
  // 동작 줄이기 설정에서는 animationiteration 이벤트 없음
  if (!loading && phase === 'loading' && isReducedMotion) setPhase('done');

  // 빛이 끝까지 지나간 시점에 스켈레톤 해제 시작
  const handleAnimationIteration = (event: AnimationEvent<HTMLDivElement>) => {
    if (!loading && event.animationName === SHINE_NAME) setPhase('leaving');
  };

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (phase === 'leaving' && event.target === event.currentTarget) {
      setPhase('done');
    }
  };

  return (
    <div
      aria-busy={phase === 'loading'}
      className={[styles.skeleton, className].filter(Boolean).join(' ')}
    >
      {phase !== 'loading' && children}
      {phase !== 'done' && (
        <div
          aria-hidden="true"
          className={[
            styles.fallback,
            phase === 'leaving' && styles['is-leaving'],
          ]
            .filter(Boolean)
            .join(' ')}
          onAnimationIteration={handleAnimationIteration}
          onAnimationEnd={handleAnimationEnd}
        >
          {fallback}
        </div>
      )}
    </div>
  );
}
