// src/components/main/side-project/SideProject.tsx

'use client';

import Image from 'next/image';
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from 'react';
import phoneComplete from '@/assets/images/main/phone-complete.png';
import phoneDesign from '@/assets/images/main/phone-design.png';
import phoneFrame from '@/assets/images/main/phone-frame.png';
import phoneWireframe from '@/assets/images/main/phone-wireframe.png';
import InlineScript from '@/components/InlineScript';
import { BREAKPOINT } from '@/constants/breakpoint';
import { IMAGE_WIDTH } from '@/constants/image-width';
import sideProject from '@/data/side-project.json';
import {
  easeOut,
  getActiveIndex,
  getDashWidth,
  getEaseValues,
  getPinValues,
  getScreenValues,
  getScroll,
  getStepScrollRatio,
  getStepValues,
  getTargetProgress,
  getTransitionScreenValues,
  type EaseValues,
  type PinValues,
  type StepTransition,
} from './motion';
import styles from './SideProject.module.scss';

// 폰 srcset 선택 기준 너비
const PHONE_SIZES = `(min-width: ${BREAKPOINT.pc}px) ${IMAGE_WIDTH.phone.max}px, (min-width: ${BREAKPOINT.tablet}px) ${IMAGE_WIDTH.phone.tabletViewport}vw, ${IMAGE_WIDTH.phone.mobileViewport}vw`;
// 단계별 폰 화면
const SCREENS = Object.freeze([
  { src: phoneWireframe, alt: '와이어프레임 화면' },
  { src: phoneDesign, alt: '디자인 화면' },
  { src: phoneComplete, alt: '완성된 주유소 화면' },
]);
// 마지막 단계 순서
const LAST_STEP_INDEX = sideProject.steps.length - 1;
// 진행값이 목표값을 따라가는 시간 기준 ms
const FOLLOW_DURATION = 140;
// 한 프레임에 반영하는 최대 경과 시간 ms
const MAX_ELAPSED = 50;
// 진행값을 목표값으로 맞추는 최소 차이
const MIN_GAP = 0.001;
// 목표값으로 바로 변경하는 차이 기준
const JUMP_GAP = 1.2;
// 단계 클릭 시 전환 시간 ms
const CLICK_DURATION = 700;
// 다음 영역이 SideProject 아래쪽을 덮는 길이 px
const NEXT_OVERLAP = 1;
// 하이드레이션 전 위치 보정 스크립트
const SCROLL_REST_SCRIPT = `(() => {
  const section = document.getElementById('projects');
  const next = section?.nextElementSibling;
  const target = document.getElementById(location.hash.slice(1));
  const [navigation] = performance.getEntriesByType('navigation');

  if (!next || !next.contains(target) || navigation?.type !== 'navigate') return;

  const setRest = () => {
    const rest =
      section.getBoundingClientRect().bottom -
      next.getBoundingClientRect().top - ${NEXT_OVERLAP};

    next.style.setProperty('--sideproject-scroll-rest', Math.max(0, rest) + 'px');
  };
  const update = () => {
    setRest();
    if (document.readyState !== 'complete') requestAnimationFrame(update);
  };

  setRest();
  target.scrollIntoView({ behavior: 'instant' });
  update();
})();`;
// 화면 아래쪽과 포커스된 요소 사이 간격 px
const FOCUS_GAP = 16;

interface SideProjectProps {
  // 고정된 동안 아래에 이어지는 영역
  children: ReactNode;
}

// 고정 영역과 다음 영역을 모두 표시하고 남는 화면 높이 px
function getPinSpace(pinHeight: number, nextSections: HTMLElement) {
  const { height } = nextSections.getBoundingClientRect();

  return Math.max(0, window.innerHeight - pinHeight - height + NEXT_OVERLAP);
}

// 남은 고정 거리 px
function getScrollRest(section: HTMLElement, nextSections: HTMLElement) {
  return Math.max(
    0,
    section.getBoundingClientRect().bottom -
      nextSections.getBoundingClientRect().top -
      NEXT_OVERLAP,
  );
}

export default function SideProject({ children }: SideProjectProps) {
  // 현재 단계 순서
  const [activeIndex, setActiveIndex] = useState(0);
  // SideProject와 다음 영역을 묶는 영역
  const pinAreaRef = useRef<HTMLDivElement>(null);
  // SideProject 영역
  const sectionRef = useRef<HTMLElement>(null);
  // 1024 이상 고정 영역
  const bodyRef = useRef<HTMLDivElement>(null);
  // 1023 이하 고정 영역
  const stageRef = useRef<HTMLDivElement>(null);
  // 영역 이름
  const labelRef = useRef<HTMLHeadingElement>(null);
  // 다음 영역
  const nextSectionsRef = useRef<HTMLDivElement>(null);
  // 단계 목록
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  // 폰 화면 목록
  const screenRefs = useRef<(HTMLImageElement | null)[]>([]);
  // 단계 클릭 처리 함수
  const selectStepRef = useRef<((index: number) => void) | null>(null);
  // 고정 계산에 쓰는 길이
  const pinRef = useRef<PinValues>({ length: 0, ease: 0, top: 0, height: 0 });
  // 감속 갱신 함수
  const updateEaseRef = useRef<(() => void) | null>(null);
  // 다음 영역 포커스 requestAnimationFrame id
  const focusFrameRef = useRef(0);
  // 마지막 입력의 키보드 여부
  const isKeyboardRef = useRef(false);

  useEffect(() => {
    const pinArea = pinAreaRef.current;
    const section = sectionRef.current;
    const body = bodyRef.current;
    const stage = stageRef.current;
    const label = labelRef.current;
    const nextSections = nextSectionsRef.current;

    if (!pinArea || !section || !body || !stage || !label || !nextSections) {
      return;
    }

    // 동작 줄이기 설정
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // SideProject 바로 앞 영역
    const previous = pinArea.previousElementSibling;
    // 1024 이상 고정 영역 사용 여부
    let isBodyPinned = false;
    // 마지막으로 지정한 감속 값
    let easeValues: EaseValues | null = null;
    // 마지막으로 확인한 SideProject 크기 px
    let size = { width: 0, height: 0 };
    // 마지막으로 보던 영역과 영역 안 위치, 고정 시작 전에는 px, 그 외에는 비율
    let view: { element: Element; position: number; isOffset: boolean } | null =
      null;

    // 스크롤 위치에 맞춰 고정 영역, 다음 영역, label 이동
    const updateEase = () => {
      if (pinRef.current.ease === 0) return;

      const { shift, labelShift, fadeHeight } = getEaseValues(
        section,
        pinRef.current,
      );

      if (shift !== easeValues?.shift) {
        (isBodyPinned ? body : stage).style.translate = `0 ${shift}px`;
        nextSections.style.translate = `0 ${shift}px`;
      }
      if (!isBodyPinned && labelShift !== easeValues?.labelShift) {
        label.style.translate = `0 ${labelShift}px`;
      }
      if (!isBodyPinned && fadeHeight !== easeValues?.fadeHeight) {
        label.style.setProperty(
          '--sideproject-label-fade-height',
          `${fadeHeight}rem`,
        );
      }

      easeValues = { shift, labelShift, fadeHeight };
    };
    // 지정한 감속 값 제거
    const clearEase = () => {
      easeValues = null;
      [body, stage, label, nextSections].forEach(({ style }) => {
        style.removeProperty('translate');
      });
      label.style.removeProperty('--sideproject-label-fade-height');
    };
    // 남는 화면 높이만큼 고정 위치 이동, 앞 영역을 고정 영역 위에 고정
    const applyPinSpace = () => {
      const space = isBodyPinned
        ? getPinSpace(getPinValues(section).height, nextSections)
        : 0;

      pinArea.style.setProperty('--sideproject-pin-space', `${space}px`);

      if (!(previous instanceof HTMLElement)) return;

      previous.style.position = space > 0 ? 'sticky' : '';
      previous.style.top =
        space > 0 ? `${space - previous.getBoundingClientRect().height}px` : '';
    };
    // 지정한 고정 위치 제거
    const clearPinSpace = () => {
      pinArea.style.removeProperty('--sideproject-pin-space');

      if (!(previous instanceof HTMLElement)) return;

      previous.style.removeProperty('position');
      previous.style.removeProperty('top');
    };
    // 화면 크기와 동작 줄이기 설정에 맞춰 감속 다시 적용
    const resetEase = () => {
      clearEase();
      pinArea.classList.toggle(styles['is-eased'], !reducedMotion.matches);
      isBodyPinned = getComputedStyle(body).position === 'sticky';
      applyPinSpace();
      pinRef.current = getPinValues(section);
      updateEase();
    };
    // SideProject 크기 변경 여부
    const isResized = () => {
      const { width, height } = section.getBoundingClientRect();

      return width !== size.width || height !== size.height;
    };
    // 보던 영역과 위치 저장, 크기 변경 직후의 스크롤 제외
    const saveView = () => {
      if (isResized()) return;

      const center = window.innerHeight / 2;
      const { length, moved } = getScroll(section, pinRef.current);
      const visible = [section, ...nextSections.children].findLast(
        (target) => target.getBoundingClientRect().top <= center,
      );
      // 고정이 풀리기 전에는 SideProject 기준
      const element = visible && moved < length ? section : visible;

      if (!element) {
        view = null;
        return;
      }

      const { top, height } = element.getBoundingClientRect();
      const isOffset = length > 0 && moved < 0;
      const isPinned = element === section && length > 0;

      view = {
        element,
        position: isOffset
          ? center - top
          : isPinned
            ? moved / length
            : (center - top) / height,
        isOffset,
      };
    };
    // 크기 변경 전에 보던 영역과 위치로 스크롤
    const restoreView = () => {
      if (!isResized()) return;

      const sectionRect = section.getBoundingClientRect();

      size = { width: sectionRect.width, height: sectionRect.height };

      if (!view) return;

      const { element, position, isOffset } = view;
      const { length, moved } = getScroll(section, pinRef.current);

      if (element === section && length > 0 && !isOffset) {
        window.scrollBy({
          top: position * length - moved,
          behavior: 'instant',
        });
        updateEase();
        return;
      }

      // 감속이 끝날 때까지 남은 거리 px
      const scrollRest = length - moved + pinRef.current.ease;

      if (element !== section && scrollRest > 0) {
        window.scrollBy({ top: scrollRest, behavior: 'instant' });
        updateEase();
      }

      const { top, height } = element.getBoundingClientRect();
      const offset = isOffset ? position : height * position;

      window.scrollBy({
        top: top + offset - window.innerHeight / 2,
        behavior: 'instant',
      });
      updateEase();
    };
    // SideProject와 앞뒤 영역 크기 변경 시 감속과 보던 위치 다시 적용
    const observer = new ResizeObserver(() => {
      resetEase();
      restoreView();
    });

    updateEaseRef.current = updateEase;
    resetEase();
    [section, nextSections, previous].forEach((element) => {
      if (element) observer.observe(element);
    });
    window.addEventListener('scroll', updateEase, { passive: true });
    window.addEventListener('scroll', saveView, { passive: true });
    reducedMotion.addEventListener('change', resetEase);

    return () => {
      updateEaseRef.current = null;
      observer.disconnect();
      window.removeEventListener('scroll', updateEase);
      window.removeEventListener('scroll', saveView);
      reducedMotion.removeEventListener('change', resetEase);
      clearEase();
      clearPinSpace();
      pinArea.classList.remove(styles['is-eased']);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const steps = stepRefs.current.filter((step) => step !== null);
    const screens = screenRefs.current.filter((screen) => screen !== null);

    if (!section) return;

    // 동작 줄이기 설정
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // 진행값 기준 폰 화면 값 목록
    const getScreens = (value: number) =>
      screens.map((_, index) => getScreenValues(value, index));
    // 현재 진행값
    let progress = reducedMotion.matches ? LAST_STEP_INDEX : 0;
    // 마지막으로 적용한 폰 화면 값 목록
    let screenValues = getScreens(progress);
    // 클릭한 단계로의 전환 정보
    let transition: StepTransition | null = null;
    // 이전 프레임 시각 ms
    let previousTime = 0;
    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 스크롤 위치 기준 진행 목표값
    const getTarget = () => {
      const { length, moved } = getScroll(section, pinRef.current);

      return length > 0 ? getTargetProgress(moved / length) : 0;
    };
    // 진행값을 단계와 폰 화면에 반영
    const applyProgress = (nextScreens = getScreens(progress)) => {
      const dashWidth = getDashWidth();
      const stepValues = steps.map((step, index) =>
        getStepValues(
          progress,
          index,
          step.getBoundingClientRect().width / dashWidth,
        ),
      );

      screenValues = nextScreens;
      stepValues.forEach(({ arrive, leave, lineCount }, index) => {
        const { style } = steps[index];

        style.setProperty('--sideproject-step-arrive', `${arrive}`);
        style.setProperty('--sideproject-step-leave', `${leave}`);
        style.setProperty('--sideproject-line-count', `${lineCount}`);
      });
      screens.forEach(({ style }, index) => {
        const { shift, dim } = screenValues[index];

        style.setProperty('--sideproject-screen-shift', `${shift}`);
        style.setProperty('--sideproject-screen-dim', `${dim}`);
      });
      setActiveIndex(getActiveIndex(progress));
    };
    // 클릭한 단계로 진행값과 폰 화면 갱신
    const runTransition = ({
      startProgress,
      startScreens,
      to,
      startTime,
    }: StepTransition) => {
      const time = Math.min(
        (performance.now() - startTime) / CLICK_DURATION,
        1,
      );
      const ratio = easeOut(time);
      const endScreens = getScreens(to);

      progress = startProgress + (to - startProgress) * ratio;
      applyProgress(
        startScreens.map((start, index) =>
          getTransitionScreenValues(start, endScreens[index], ratio),
        ),
      );

      if (time === 1) transition = null;
    };
    // 목표값을 따라 진행값 갱신, 목표값 도달 여부 반환
    const followTarget = (elapsed: number) => {
      const target = getTarget();
      const gap = target - progress;

      progress += gap * (1 - Math.exp(-elapsed / FOLLOW_DURATION));

      if (Math.abs(gap) > JUMP_GAP || Math.abs(target - progress) < MIN_GAP) {
        progress = target;
      }

      applyProgress();

      return progress === target;
    };
    // 전환과 목표값 도달이 끝날 때까지 프레임마다 갱신
    const updateFrame = () => {
      const time = performance.now();
      const elapsed = Math.min(time - previousTime, MAX_ELAPSED);
      let isFinished = false;

      previousTime = time;

      if (transition) {
        runTransition(transition);
      } else {
        isFinished = followTarget(elapsed);
      }

      frame = isFinished ? 0 : window.requestAnimationFrame(updateFrame);
    };
    // 다음 프레임 진행값 갱신 예약
    const scheduleUpdate = () => {
      if (reducedMotion.matches || frame) return;

      previousTime = performance.now();
      frame = window.requestAnimationFrame(updateFrame);
    };
    // 진행값을 목표값으로 바로 변경
    const resetProgress = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      transition = null;
      if (!reducedMotion.matches) progress = getTarget();
      applyProgress();
    };
    // 동작 줄이기 설정 변경 시 진행값 변경
    const handleMotionChange = () => {
      progress = LAST_STEP_INDEX;
      resetProgress();
    };
    // 단계 클릭 시 스크롤 위치와 화면 변경
    const selectStep = (index: number) => {
      if (reducedMotion.matches) {
        progress = index;
        applyProgress();
        return;
      }

      const { length, moved } = getScroll(section, pinRef.current);
      const isPinned = moved >= 0 && moved <= length;
      // 이동 중이거나 고정된 단계 여부
      const isSelected = transition
        ? transition.to === index
        : isPinned && getTargetProgress(moved / length) === index;

      if (isSelected) return;

      window.scrollTo({
        top: window.scrollY + getStepScrollRatio(index) * length - moved,
        behavior: 'instant',
      });
      transition = {
        startProgress: progress,
        startScreens: screenValues,
        to: index,
        startTime: performance.now(),
      };
      scheduleUpdate();
    };
    // SideProject 크기 변경 시 진행값 변경
    const observer = new ResizeObserver(resetProgress);

    selectStepRef.current = selectStep;
    observer.observe(section);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    reducedMotion.addEventListener('change', handleMotionChange);

    return () => {
      selectStepRef.current = null;
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      reducedMotion.removeEventListener('change', handleMotionChange);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const nextSections = nextSectionsRef.current;

    if (!section || !nextSections) return;

    const [navigation] = performance.getEntriesByType(
      'navigation',
    ) as PerformanceNavigationTiming[];
    // 주소의 id에 해당하는 요소
    const target = document.getElementById(window.location.hash.slice(1));
    // 예약된 requestAnimationFrame id
    let frame = 0;

    // 링크 이동 위치 계산용 남은 고정 거리 지정, 페이지 로딩 중에는 프레임마다 갱신
    const updateScrollRest = () => {
      window.cancelAnimationFrame(frame);
      nextSections.style.setProperty(
        '--sideproject-scroll-rest',
        `${getScrollRest(section, nextSections)}px`,
      );

      if (document.readyState !== 'complete') {
        frame = window.requestAnimationFrame(updateScrollRest);
      }
    };

    // 주소로 처음 열었을 때 위치 보정, 새로 고침과 뒤로 가기 제외
    if (navigation?.type === 'navigate' && nextSections.contains(target)) {
      updateScrollRest();
      target?.scrollIntoView({ behavior: 'instant' });
    }

    document.addEventListener('click', updateScrollRest, true);

    return () => {
      document.removeEventListener('click', updateScrollRest, true);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const handlePointerDown = () => {
      isKeyboardRef.current = false;
    };
    const handleKeyDown = () => {
      isKeyboardRef.current = true;
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, []);

  // 언마운트 시 requestAnimationFrame 취소
  useEffect(() => () => window.cancelAnimationFrame(focusFrameRef.current), []);

  // 고정 중 화면 아래로 넘친 요소에 키보드 포커스 시 고정이 풀린 위치로 스크롤
  const handleBodyFocus = (event: FocusEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const { currentTarget, target } = event;

    if (!section || !stage || !target.matches(':focus-visible')) return;

    // 고정 영역, 1024 이상 body, 1023 이하 stage
    const pinned = [currentTarget, stage].find(
      (element) => getComputedStyle(element).position === 'sticky',
    );

    if (!pinned?.contains(target)) return;

    const { length, moved } = getScroll(section, pinRef.current);
    // 고정이 풀릴 때까지 남은 거리 px
    const scrollRest = length - moved;
    // 고정 중 화면 아래로 넘친 길이 px
    const overflow =
      target.getBoundingClientRect().bottom -
      pinned.getBoundingClientRect().top +
      pinRef.current.top -
      window.innerHeight;

    if (overflow <= 0 || scrollRest <= 0) return;

    window.scrollBy({
      top: scrollRest + overflow + FOCUS_GAP,
      behavior: 'instant',
    });
    updateEaseRef.current?.();
  };
  // 다음 영역의 화면 밖 요소에 키보드 포커스 시 해당 요소 위치로 스크롤
  const handleNextFocus = ({ target }: FocusEvent<HTMLDivElement>) => {
    window.cancelAnimationFrame(focusFrameRef.current);

    if (!isKeyboardRef.current || !target.matches(':focus-visible')) return;

    // 브라우저 기본 스크롤 이후 실행
    focusFrameRef.current = window.requestAnimationFrame(() => {
      const section = sectionRef.current;

      if (!section) return;

      updateEaseRef.current?.();

      const { top, right, bottom, left } = target.getBoundingClientRect();
      const isVisible =
        top >= 0 &&
        left >= 0 &&
        bottom <= window.innerHeight &&
        right <= document.documentElement.clientWidth;

      if (isVisible) return;

      const { length, moved } = getScroll(section, pinRef.current);
      // 감속이 끝날 때까지 남은 거리 px
      const scrollRest = length - moved + pinRef.current.ease;

      if (scrollRest > 0) {
        window.scrollBy({ top: scrollRest, behavior: 'instant' });
        updateEaseRef.current?.();
      }

      target.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'instant',
      });
    });
  };

  return (
    <div ref={pinAreaRef} className={styles['pin-area']}>
      <section
        ref={sectionRef}
        id="projects"
        className={styles['side-project']}
      >
        <div ref={bodyRef} className={styles.body} onFocus={handleBodyFocus}>
          <h2 ref={labelRef} className={styles.label}>
            <span className={styles['label-mark']} aria-hidden="true">
              #
            </span>
            <span className={styles['label-text']}>SIDE PROJECT</span>
          </h2>
          <h3 className={styles.title}>{sideProject.title}</h3>
          <p className={styles.description}>{sideProject.description}</p>
          <dl className={styles.specs}>
            {sideProject.specs.map((spec) => (
              <div key={spec.term} className={styles.spec}>
                <dt className={styles['spec-term']}>{spec.term}</dt>
                <dd className={styles['spec-text']}>{spec.text}</dd>
              </div>
            ))}
          </dl>
          <div ref={stageRef} className={styles.stage}>
            <ol role="list" className={styles.steps}>
              {sideProject.steps.map((step, index) => {
                const isActive = index === activeIndex;

                return (
                  <li
                    key={step}
                    ref={(node) => {
                      stepRefs.current[index] = node;
                    }}
                    className={[styles.step, isActive && styles['is-active']]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <button
                      type="button"
                      className={styles['step-button']}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => selectStepRef.current?.(index)}
                    >
                      {step}
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className={styles.phone}>
              <div className={styles.device}>
                <div className={styles.screens}>
                  {SCREENS.map((screen, index) => (
                    <Image
                      key={screen.alt}
                      ref={(node) => {
                        screenRefs.current[index] = node;
                      }}
                      className={styles.screen}
                      src={screen.src}
                      alt={screen.alt}
                      aria-hidden={index === activeIndex ? undefined : true}
                      sizes={PHONE_SIZES}
                      loading="eager"
                      draggable={false}
                    />
                  ))}
                </div>
                <Image
                  className={styles.frame}
                  src={phoneFrame}
                  alt=""
                  sizes={PHONE_SIZES}
                  draggable={false}
                />
              </div>
            </div>
            <div className={styles.links}>
              {sideProject.links.map((link) => (
                <a
                  key={link.text}
                  className={styles.link}
                  href={link.href || undefined}
                  target={link.newWindow ? '_blank' : undefined}
                  rel={link.newWindow ? 'noopener' : undefined}
                  data-variant={link.variant}
                >
                  <span className={styles['link-text']}>{link.text}</span>
                  {link.newWindow && (
                    <span className="sr-only"> 새 창 열림</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div
        ref={nextSectionsRef}
        className={styles['next-sections']}
        onFocus={handleNextFocus}
        suppressHydrationWarning
      >
        {children}
      </div>
      <InlineScript html={SCROLL_REST_SCRIPT} />
    </div>
  );
}
