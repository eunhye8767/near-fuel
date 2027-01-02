// src/components/skeleton/Skeleton.tsx

'use client';

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
  type AnimationEvent,
  type ReactNode,
} from 'react';
import styles from './Skeleton.module.scss';

interface SkeletonProps {
  loading: boolean;
  // 로딩 중 표시할 콘텐츠
  fallback: ReactNode;
  children: ReactNode;
  className?: string;
  // 스켈레톤 종료 콜백
  onEnd?: () => void;
}

// loading 로딩 중, leaving 전환 중, done 완료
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
  onEnd,
}: SkeletonProps) {
  const [phase, setPhase] = useState<Phase>(loading ? 'loading' : 'done');
  const previousPhaseRef = useRef(phase);
  const isReducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  if (loading && phase !== 'loading') setPhase('loading');
  // 동작 줄이기 설정 시 전환 생략
  if (!loading && phase === 'loading' && isReducedMotion) setPhase('done');

  const handleEnd = useEffectEvent(() => onEnd?.());

  // 스켈레톤 종료 후 콜백 실행
  useEffect(() => {
    if (previousPhaseRef.current === phase) return;

    previousPhaseRef.current = phase;

    if (phase === 'done') handleEnd();
  }, [phase]);

  // 애니메이션 1회 반복 후 전환 시작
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
