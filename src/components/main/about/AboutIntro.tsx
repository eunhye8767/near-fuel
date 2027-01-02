// src/components/main/about/AboutIntro.tsx

'use client';

import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type TransitionEvent,
} from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import about from '@/data/about.json';
import { cancelTransitions, isSkipReached, isTriggerReached } from './motion';
import styles from './About.module.scss';

interface AboutIntroProps {
  // About me 글씨 완료 여부
  isWritten: boolean;
  // 모든 단계 표시 완료 시 실행
  onFinished: () => void;
}

type Step = 'greeting' | 'description' | 'resume';

interface Motion {
  // 표시된 단계
  shownSteps: readonly Step[];
  // 효과가 진행 중인 단계
  playingStep: Step | null;
}

interface Scramble {
  // 동시에 나오는 중인 글자 수
  playingCount: number;
  // 글자 변경 간격 ms
  interval: number;
  // 글자 수에 따른 전체 시간 ms
  getDuration: (length: number) => number;
}

interface Line {
  // 원래 글자
  text: string;
  // 전체 글자에서의 시작 순서
  start: number;
  // 줄이 속한 텍스트 노드의 시작 순서
  nodeStart: number;
  // 나온 글자와 나오는 중인 글자
  visibleNode: Text;
  // 아직 안 나온 글자
  hiddenElement: HTMLElement;
}

// 등장 단계 목록
const STEPS: readonly Step[] = Object.freeze([
  'greeting',
  'description',
  'resume',
]);
// 등장 전 상태
const INITIAL_MOTION: Motion = Object.freeze({
  shownSteps: [],
  playingStep: null,
});
// 모든 단계가 표시된 상태
const FINISHED_MOTION: Motion = Object.freeze({
  shownSteps: STEPS,
  playingStep: null,
});
// 단계별 글자 효과 설정
const SCRAMBLE: Partial<Record<Step, Scramble>> = Object.freeze({
  greeting: {
    playingCount: 1,
    interval: 40,
    getDuration: (length: number) => length * 130,
  },
  description: { playingCount: 4, interval: 30, getDuration: () => 2500 },
});
// 한글 대신 표시하는 자모
const JAMO = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ';
// 한글 한 글자
const HANGUL = /[가-힣]/;
// 섞는 대상, 한글 한 글자와 영문 단어
const SCRAMBLE_TARGET = /[가-힣]|[a-z]+/gi;
// 단어 끝 글자와 다음 단어 앞 공백
const WORD_SPACE = /(\S) (?=\S)/g;
// 인사말
const GREETING = (
  <>
    안녕하세요.
    <br />
    <b className={styles['greeting-name']}>이은혜</b>입니다.
  </>
);

// 무작위 자모 선택
function getRandomJamo() {
  return JAMO[Math.floor(Math.random() * JAMO.length)];
}

// 글자 순서 섞기
function shuffle(letters: string[]) {
  const result = [...letters];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));

    [result[index], result[target]] = [result[target], result[index]];
  }

  return result;
}

// 맞춰진 글자 수 이후의 글자 섞기
function scrambleText(text: string, settledCount: number) {
  return text.replace(SCRAMBLE_TARGET, (word, index: number) => {
    const settled = Math.min(Math.max(settledCount - index, 0), word.length);
    const rest = [...word.slice(settled)];
    const mixed = HANGUL.test(word) ? rest.map(getRandomJamo) : shuffle(rest);

    return word.slice(0, settled) + mixed.join('');
  });
}

// 텍스트 노드 일부의 화면 위치와 크기
function getTextRect(node: Node, start: number, end: number) {
  const range = document.createRange();

  range.setStart(node, start);
  range.setEnd(node, end);

  return range.getBoundingClientRect();
}

// 현재 줄이 바뀌는 공백에서 글자 나누기
function splitLines(node: Node, text: string) {
  return text
    .replace(WORD_SPACE, (matched, letter: string, index: number) => {
      const current = getTextRect(node, index, index + 1);
      const next = getTextRect(node, index + 2, index + 3);

      return next.top >= current.bottom ? `${letter}\n` : matched;
    })
    .split('\n');
}

// 너비가 고정된 줄 요소 생성
function createLine(width: number) {
  const element = document.createElement('span');
  const visibleNode = document.createTextNode('');
  const hiddenElement = document.createElement('span');

  Object.assign(element.style, {
    display: 'inline-block',
    width: `${width}px`,
    textAlign: 'left',
    whiteSpace: 'nowrap',
  });
  hiddenElement.style.visibility = 'hidden';
  element.append(visibleNode, hiddenElement);

  return { element, visibleNode, hiddenElement };
}

// 하위 텍스트 노드별 원래 글자와 효과용 요소
function getTextGroup(root: Element) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const items: { node: Node; text: string; wrapper: HTMLElement }[] = [];
  const lines: Line[] = [];
  let length = 0;

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.nodeValue ?? '';
    const wrapper = document.createElement('span');
    const nodeStart = length;
    // 텍스트 노드 안에서의 줄 시작 순서
    let start = 0;

    splitLines(node, text).forEach((line) => {
      const { width } = getTextRect(node, start, start + line.length);
      const { element, ...targets } = createLine(width);

      if (start > 0) wrapper.append(document.createElement('br'));

      wrapper.append(element);
      lines.push({
        text: line,
        start: nodeStart + start,
        nodeStart,
        ...targets,
      });
      start += line.length + 1;
    });
    items.push({ node, text, wrapper });
    length += text.length;
  }

  return { items, lines, length };
}

export default function AboutIntro({ isWritten, onFinished }: AboutIntroProps) {
  // 소개 글 전체 영역
  const introRef = useRef<HTMLDivElement>(null);
  // 단계별 요소
  const elementsRef = useRef<Partial<Record<Step, HTMLElement | null>>>({});
  const [{ shownSteps, playingStep }, setMotion] = useState(INITIAL_MOTION);
  // 모든 단계 표시 완료 여부
  const isFinished = shownSteps.length === STEPS.length && !playingStep;
  const handleFinished = useEffectEvent(onFinished);

  // 모든 단계 표시 완료 전달
  useEffect(() => {
    if (isFinished) handleFinished();
  }, [isFinished]);

  // 동작 줄이기 설정 시 모든 단계 표시
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = () => {
      if (!reducedMotion.matches) return;

      cancelTransitions(elementsRef.current.resume);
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

  // 다음 단계 시작 조건 확인
  useEffect(() => {
    if (shownSteps.length === STEPS.length) return;

    // 글씨가 써지는 중에는 건너뛰기 조건 적용
    const isReached =
      isWritten || shownSteps.length > 0 ? isTriggerReached : isSkipReached;
    // 예약된 requestAnimationFrame id
    let frame = 0;

    const getRect = (step: Step) =>
      elementsRef.current[step]?.getBoundingClientRect() ?? new DOMRect();
    // 기다리는 단계, 인사말 다음은 화면에서 위에 있는 순서
    const getWaitingSteps = (): Step[] => {
      if (!shownSteps.includes('greeting')) return ['greeting'];

      return STEPS.filter((step) => !shownSteps.includes(step)).sort(
        (a, b) => getRect(a).top - getRect(b).top,
      );
    };
    // 기다리는 단계 중 시작할 순서
    const findNextIndex = (waitingSteps: Step[]) => {
      if (!playingStep) return isReached(getRect(waitingSteps[0])) ? 0 : -1;

      const playingRect = getRect(playingStep);
      const waitingRects = waitingSteps.map(getRect);

      return waitingRects.findLastIndex((rect, index) =>
        isSkipReached(rect, [playingRect, ...waitingRects.slice(0, index)]),
      );
    };
    const checkStep = () => {
      const waitingSteps = getWaitingSteps();
      const index = findNextIndex(waitingSteps);

      // 단계를 시작한 뒤의 중복 확인 방지
      if (index < 0) {
        frame = 0;
        return;
      }

      const step = waitingSteps[index];

      if (playingStep) cancelTransitions(elementsRef.current[playingStep]);

      setMotion({
        shownSteps: [...shownSteps, ...waitingSteps.slice(0, index + 1)],
        // 화면 위로 지나간 요소의 효과 생략
        playingStep: getRect(step).bottom > 0 ? step : null,
      });
    };
    // 다음 프레임 확인 예약
    const scheduleCheck = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(checkStep);
    };

    scheduleCheck();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);

    return () => {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.cancelAnimationFrame(frame);
    };
  }, [isWritten, playingStep, shownSteps]);

  // 한 글자씩 순서대로 나오는 효과
  useLayoutEffect(() => {
    const intro = introRef.current;
    const scramble = playingStep && SCRAMBLE[playingStep];
    const element = playingStep && elementsRef.current[playingStep];

    if (!intro || !scramble || !element) return;

    const { playingCount, interval, getDuration } = scramble;
    const { items, lines, length } = getTextGroup(element);
    const duration = getDuration(length);
    // 효과 시작 시 소개 글 너비
    const startWidth = intro.offsetWidth;
    const startTime = performance.now();
    // 마지막으로 글자를 변경한 순서
    let previousCount = 0;
    // 예약된 requestAnimationFrame id
    let frame = 0;

    const updateText = (elapsed: number) => {
      // 나온 글자 수
      const shownCount = Math.floor((length * elapsed) / duration);

      lines.forEach(
        ({ text, start, nodeStart, visibleNode, hiddenElement }) => {
          // 앞 텍스트 노드가 모두 나오기 전의 글자 숨김
          const visibleCount =
            shownCount < nodeStart
              ? 0
              : Math.max(shownCount + playingCount - start, 0);

          visibleNode.nodeValue = scrambleText(text, shownCount - start).slice(
            0,
            visibleCount,
          );
          hiddenElement.textContent = text.slice(visibleCount);
        },
      );
    };
    // 효과용 요소 삭제와 원래 글자 복원
    const restoreText = () => {
      items.forEach(({ node, text, wrapper }) => {
        wrapper.remove();
        node.nodeValue = text;
      });
    };
    // 진행 중인 단계의 효과 종료
    const finishStep = () => {
      setMotion((motion) =>
        motion.playingStep === playingStep
          ? { ...motion, playingStep: null }
          : motion,
      );
    };
    // 너비 변경 시 효과 종료
    const resizeObserver = new ResizeObserver(() => {
      if (intro.offsetWidth === startWidth) return;

      resizeObserver.disconnect();
      restoreText();
      finishStep();
    });
    const playFrame = (now: number) => {
      const elapsed = now - startTime;
      const count = Math.floor(elapsed / interval);

      if (elapsed >= duration) {
        finishStep();
        return;
      }

      if (count > previousCount) {
        previousCount = count;
        updateText(elapsed);
      }

      frame = window.requestAnimationFrame(playFrame);
    };

    // 원래 글자 자리에 효과용 요소 추가
    items.forEach(({ node, wrapper }) => {
      node.nodeValue = '';
      node.parentNode?.insertBefore(wrapper, node);
    });
    updateText(0);
    frame = window.requestAnimationFrame(playFrame);
    resizeObserver.observe(intro);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(frame);
      restoreText();
    };
  }, [playingStep]);

  const getClassName = (step: Step) =>
    [
      styles[step],
      shownSteps.includes(step) && styles['is-shown'],
      playingStep === step && styles['is-playing'],
    ]
      .filter(Boolean)
      .join(' ');

  // 표시 전 링크에 포커스 시 모든 단계 표시
  const handleFocus = () => {
    if (!shownSteps.includes('resume')) setMotion(FINISHED_MOTION);
  };

  // 문서 링크 등장 완료
  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (
      event.target === event.currentTarget &&
      event.propertyName === 'opacity'
    ) {
      setMotion((motion) => ({ ...motion, playingStep: null }));
    }
  };

  return (
    <div ref={introRef} className={styles.intro}>
      <div className={styles.profile}>
        {playingStep === 'greeting' && <p className="sr-only">{GREETING}</p>}
        <p
          ref={(node) => {
            elementsRef.current.greeting = node;
          }}
          className={getClassName('greeting')}
          aria-hidden={playingStep === 'greeting' || undefined}
        >
          {GREETING}
        </p>
        <div
          ref={(node) => {
            elementsRef.current.resume = node;
          }}
          className={getClassName('resume')}
          onTransitionEnd={handleTransitionEnd}
        >
          {about.documents.map(({ href, labels }) => (
            <a
              key={href}
              className={styles['resume-link']}
              href={href}
              target="_blank"
              rel="noopener"
              onFocus={handleFocus}
            >
              {labels.map((label, index) => (
                <span key={label} className={styles['resume-text']}>
                  {index > 0 && ' '}
                  {label}
                </span>
              ))}
              <SvgIcon
                name="external-link-line"
                className={styles['resume-icon']}
              />
              <span className="sr-only"> 새 창 열림</span>
            </a>
          ))}
        </div>
      </div>
      {playingStep === 'description' && (
        <div className="sr-only">
          {about.descriptions.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      )}
      <div
        ref={(node) => {
          elementsRef.current.description = node;
        }}
        className={getClassName('description')}
        aria-hidden={playingStep === 'description' || undefined}
      >
        {about.descriptions.map((text) => (
          <p key={text} className={styles['description-text']}>
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}
