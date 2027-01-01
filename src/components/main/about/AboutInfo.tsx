// src/components/main/about/AboutInfo.tsx

'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TransitionEvent,
} from 'react';
import about from '@/data/about.json';
import { isTriggerReached } from './trigger';
import styles from './About.module.scss';

interface AboutInfoProps {
  // 소개 글 등장 완료 여부
  isIntroFinished: boolean;
}

interface Motion {
  // 표시된 묶음
  shownGroups: readonly string[];
  // 효과가 진행 중인 묶음
  playingGroup: string | null;
}

// 연락처 제목
const CONTACT_TITLE = 'CONTACT';
// 기술, 도구 목록
const LISTS = Object.freeze([
  {
    title: 'SKILLS',
    items: about.skills,
    // 768 이상 열 개수
    columns: 2,
  },
  { title: 'TOOLS', items: about.tools },
]);
// 등장 순서대로 나열한 묶음 제목
const GROUPS: readonly string[] = Object.freeze([
  CONTACT_TITLE,
  ...LISTS.map(({ title }) => title),
]);
// 등장 전 상태
const INITIAL_MOTION: Motion = Object.freeze({
  shownGroups: [],
  playingGroup: null,
});
// 모든 묶음이 표시된 상태
const FINISHED_MOTION: Motion = Object.freeze({
  shownGroups: GROUPS,
  playingGroup: null,
});

// 묶음 안에서의 등장 순서 스타일
function getOrderStyle(order: number) {
  return { '--about-item-order': order } as CSSProperties;
}

// 진행 중인 전환 취소
function cancelTransitions(element: HTMLElement | null) {
  element?.getAnimations({ subtree: true }).forEach((animation) => {
    animation.cancel();
  });
}

export default function AboutInfo({ isIntroFinished }: AboutInfoProps) {
  // 묶음 전체 영역
  const infoRef = useRef<HTMLDivElement>(null);
  // 묶음별 요소
  const elementsRef = useRef<Record<string, HTMLElement | null>>({});
  const [{ shownGroups, playingGroup }, setMotion] = useState(INITIAL_MOTION);

  // 동작 줄이기 설정 시 모든 묶음 표시
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = () => {
      if (!reducedMotion.matches) return;

      cancelTransitions(infoRef.current);
      setMotion(FINISHED_MOTION);
    };
    // 예약된 requestAnimationFrame id
    const frame = window.requestAnimationFrame(handleChange);

    reducedMotion.addEventListener('change', handleChange);

    return () => {
      reducedMotion.removeEventListener('change', handleChange);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  // 다음 묶음 시작 조건 확인
  useEffect(() => {
    const group = GROUPS.find((title) => !shownGroups.includes(title));

    if (!isIntroFinished || playingGroup || !group) return;

    // 예약된 requestAnimationFrame id
    let frame = 0;

    const checkGroup = () => {
      const rect = elementsRef.current[group]?.getBoundingClientRect();

      frame = 0;

      if (!rect || !isTriggerReached(rect)) return;

      setMotion({
        shownGroups: [...shownGroups, group],
        // 화면 위로 지나간 묶음의 효과 생략
        playingGroup: rect.bottom > 0 ? group : null,
      });
    };
    // 다음 프레임 확인 예약
    const scheduleCheck = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(checkGroup);
    };

    scheduleCheck();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);

    return () => {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.cancelAnimationFrame(frame);
    };
  }, [isIntroFinished, playingGroup, shownGroups]);

  const getClassName = (title: string) =>
    [
      styles['info-group'],
      shownGroups.includes(title) && styles['is-shown'],
      playingGroup === title && styles['is-playing'],
    ]
      .filter(Boolean)
      .join(' ');

  // 표시 전 링크에 포커스 시 모든 묶음 표시
  const handleFocus = () => {
    if (
      !shownGroups.includes(CONTACT_TITLE) ||
      playingGroup === CONTACT_TITLE
    ) {
      cancelTransitions(infoRef.current);
      setMotion(FINISHED_MOTION);
    }
  };

  // 묶음의 마지막 항목 등장 완료
  const handleTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (
      event.target === event.currentTarget &&
      event.propertyName === 'opacity'
    ) {
      setMotion((motion) => ({ ...motion, playingGroup: null }));
    }
  };

  return (
    <div ref={infoRef} className={styles.info}>
      <div
        ref={(node) => {
          elementsRef.current[CONTACT_TITLE] = node;
        }}
        className={getClassName(CONTACT_TITLE)}
      >
        <h3 className={styles.subtitle} style={getOrderStyle(0)}>
          {CONTACT_TITLE}
        </h3>
        <dl className={styles.contact}>
          {about.contacts.map((contact, index) => (
            <div key={contact.term} className={styles['contact-item']}>
              <dt className={styles.term} style={getOrderStyle(index * 2 + 1)}>
                {contact.term}
              </dt>
              <dd
                className={styles.detail}
                style={getOrderStyle(index * 2 + 2)}
                onTransitionEnd={
                  index === about.contacts.length - 1
                    ? handleTransitionEnd
                    : undefined
                }
              >
                <a
                  className={styles.link}
                  href={contact.href}
                  target={contact.newWindow ? '_blank' : undefined}
                  rel={contact.newWindow ? 'noopener' : undefined}
                  onFocus={handleFocus}
                >
                  {contact.text}
                  {contact.newWindow && (
                    <span className="sr-only"> 새 창 열림</span>
                  )}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {LISTS.map((list) => (
        <div
          key={list.title}
          ref={(node) => {
            elementsRef.current[list.title] = node;
          }}
          className={getClassName(list.title)}
        >
          <h3 className={styles.subtitle} style={getOrderStyle(0)}>
            {list.title}
          </h3>
          <ul role="list" className={styles.list} data-columns={list.columns}>
            {list.items.map((item, index) => (
              <li
                key={item}
                className={styles.item}
                style={getOrderStyle(index + 1)}
                onTransitionEnd={
                  index === list.items.length - 1
                    ? handleTransitionEnd
                    : undefined
                }
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
