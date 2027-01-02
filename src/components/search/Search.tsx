// src/components/search/Search.tsx

'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type AnimationEvent,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from 'react';
import { createPortal } from 'react-dom';
import MoreButton from '@/components/button/MoreButton';
import TextButton from '@/components/button/TextButton';
import Empty from '@/components/empty/Empty';
import SvgIcon from '@/components/icon/SvgIcon';
import Skeleton from '@/components/skeleton/Skeleton';
import { MAX_QUERY_LENGTH } from '@/constants/search';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollFit } from '@/hooks/useScrollFit';
import { useScrollLock } from '@/hooks/useScrollLock';
import styles from './Search.module.scss';

export interface SearchResult {
  id: string;
  // address 주소, place 장소
  type: 'address' | 'place';
  // 장소 이름, 주소
  name: string;
  // 도로명 주소
  address?: string;
  // 지번 주소
  jibun?: string;
  // 거리 km
  distance?: number;
}

interface SearchProps {
  open: boolean;
  // 닫기 요청 콜백
  onClose: () => void;
  // 마지막 검색어
  keyword?: string;
  results: SearchResult[];
  // 검색 로딩 여부
  loading?: boolean;
  // 더보기 버튼 표시 여부
  hasMore?: boolean;
  // 추가 결과 로딩 여부
  loadingMore?: boolean;
  // 검색 요청 실패 여부
  error?: boolean;
  // 앞뒤 공백을 제거한 검색어 전달
  onSearch: (keyword: string) => void;
  onMore: () => void;
  onLocate: () => void;
  onSelect: (id: string) => void;
}

const TITLE = '주소 검색';
const CLOSE_LABEL = '닫기';
const CLEAR_LABEL = '검색어 지우기';
const PLACEHOLDER = '동, 도로명, 건물명으로 검색';
const BLANK_MESSAGE = '검색어를 입력해 주세요.';
const LOCATE_LABEL = '현재 위치로 찾기';
const RESULTS_LABEL = '검색 결과';
// 출력 순서별 결과 묶음
const GROUPS = [
  { type: 'address', title: '주소' },
  { type: 'place', title: '장소' },
] as const;
const MORE_LABEL = '더보기';
const JIBUN_LABEL = '지번';
const EMPTY_TITLE = '검색 결과가 없습니다.';
const EMPTY_MESSAGE = '동, 도로명, 건물명을\n다시 확인해 주세요.';
const ERROR_TITLE = '검색 결과를 불러오지 못했습니다.';
const ERROR_MESSAGE = '잠시 후 다시 검색해 주세요.';
// 터치 기기 미디어 쿼리
const TOUCH_QUERY = '(hover: none) and (pointer: coarse)';
const SKELETON_KEYS = [0, 1, 2];

const subscribe = () => () => {};

// 정규식 특수 문자 이스케이프
function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 검색어 강조 표시
function renderName(name: string, keyword?: string) {
  if (!keyword) return name;

  return name
    .split(new RegExp(`(${escapeRegExp(keyword)})`, 'gi'))
    .map((part, index) => (index % 2 === 1 ? <b key={index}>{part}</b> : part));
}

export default function Search({
  open,
  onClose,
  keyword,
  results,
  loading = false,
  hasMore = false,
  loadingMore = false,
  error = false,
  onSearch,
  onMore,
  onLocate,
  onSelect,
}: SearchProps) {
  // 클라이언트 렌더링 여부
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isOpened = open && isClient;
  // 팝업 마운트 여부
  const [isMounted, setIsMounted] = useState(false);
  // 이전 열림 상태
  const [wasOpened, setWasOpened] = useState(false);
  const [value, setValue] = useState('');
  // 빈 검색어 안내 표시 여부
  const [isBlank, setIsBlank] = useState(false);
  // 로딩, 스켈레톤 전환 중 목록 스크롤 잠금 여부
  const [isListLocked, setIsListLocked] = useState(loading);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLElement>(null);
  const resultRefs = useRef(new Map<string, HTMLButtonElement>());
  // 더보기 클릭 전 결과 개수
  const moreIndexRef = useRef<number | null>(null);
  // 딤 영역 mousedown 여부
  const isDimPressed = useRef(false);
  const titleId = useId();
  const inputId = useId();
  const messageId = useId();
  const groupId = useId();
  // 팝업 열림 시 스크롤 영역 재측정
  const isFit = useScrollFit(scrollRef, isMounted);

  if (isOpened && !isMounted) {
    setIsMounted(true);
    // 팝업 열림 시 잠금 초기화
    setIsListLocked(loading);
  }

  if (loading && !isListLocked) setIsListLocked(true);

  // 팝업 열림 시 입력값 초기화
  if (isOpened !== wasOpened) {
    setWasOpened(isOpened);

    if (isOpened) {
      setValue(keyword ?? '');
      setIsBlank(false);
    }
  }

  useScrollLock(isOpened);
  useEscapeKey(isOpened, onClose);
  useFocusTrap(isOpened, searchRef, inputRef);

  // 추가된 첫 번째 결과로 포커스 이동
  useEffect(() => {
    const index = moreIndexRef.current;

    if (index === null || results.length <= index) return;

    const active = document.activeElement;

    moreIndexRef.current = null;

    // 다른 요소에 포커스가 있는 경우 제외
    if (active !== moreRef.current && active !== document.body) return;

    // 스크롤 위치 유지
    resultRefs.current.get(results[index].id)?.focus({ preventScroll: true });
  }, [results]);

  if (!isMounted) return null;

  const handleDimMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    isDimPressed.current = event.target === event.currentTarget;
  };

  const handleDimClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isDimPressed.current && event.target === event.currentTarget) onClose();
  };

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    // 하위 요소의 animationend 제외
    if (!isOpened && event.target === event.currentTarget) setIsMounted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = value.trim();

    // 빈 검색어 예외 처리
    if (!trimmed) {
      setIsBlank(true);
      return;
    }

    moreIndexRef.current = null;
    scrollRef.current?.scrollTo({ top: 0 });
    onSearch(trimmed);

    // 터치 기기 키보드 닫기
    if (window.matchMedia(TOUCH_QUERY).matches) inputRef.current?.blur();
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setIsBlank(false);
  };

  const handleClear = () => {
    setValue('');
    setIsBlank(false);
    inputRef.current?.focus();
  };

  const handleLocate = () => {
    onLocate();
    onClose();
  };

  const handleSelect = (id: string) => {
    onSelect(id);
    onClose();
  };

  // 더보기 중복 요청 방지
  const handleMore = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    if (loadingMore) return;

    moreIndexRef.current =
      document.activeElement === event.currentTarget ? results.length : null;
    onMore();
  };

  const closingClass = !isOpened && styles['is-closing'];
  const hasResults = results.length > 0;
  // 결과가 있는 묶음
  const groups = GROUPS.map((group) => ({
    ...group,
    items: results.filter(({ type }) => type === group.type),
  })).filter(({ items }) => items.length > 0);
  const status =
    keyword && !loading && hasResults
      ? `${RESULTS_LABEL} ${results.length}개`
      : '';

  return createPortal(
    <div
      className={[styles.dim, closingClass].filter(Boolean).join(' ')}
      inert={!isOpened}
      onMouseDown={handleDimMouseDown}
      onClick={handleDimClick}
      onAnimationEnd={handleAnimationEnd}
    >
      <div
        ref={searchRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={[styles.search, closingClass].filter(Boolean).join(' ')}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {TITLE}
          </h2>
          <button
            type="button"
            aria-label={CLOSE_LABEL}
            className={styles.close}
            onClick={onClose}
          >
            <SvgIcon name="close-line" className={styles['close-icon']} />
          </button>
        </div>
        <div className={styles.controls}>
          <form role="search" onSubmit={handleSubmit}>
            <div className={styles.field}>
              <SvgIcon name="search-line" className={styles['search-icon']} />
              <label htmlFor={inputId} className="sr-only">
                {TITLE}
              </label>
              <input
                ref={inputRef}
                id={inputId}
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                maxLength={MAX_QUERY_LENGTH}
                placeholder={PLACEHOLDER}
                value={value}
                aria-invalid={isBlank || undefined}
                aria-describedby={isBlank ? messageId : undefined}
                className={styles.input}
                onChange={handleChange}
              />
              {value !== '' && (
                <button
                  type="button"
                  aria-label={CLEAR_LABEL}
                  className={styles.clear}
                  onClick={handleClear}
                >
                  <SvgIcon
                    name="close-circle-fill"
                    className={styles['clear-icon']}
                  />
                </button>
              )}
            </div>
          </form>
          {isBlank && (
            <p id={messageId} role="alert" className={styles.message}>
              {BLANK_MESSAGE}
            </p>
          )}
          <TextButton onClick={handleLocate}>{LOCATE_LABEL}</TextButton>
        </div>
        <p role="status" className="sr-only">
          {status}
        </p>
        <div
          ref={scrollRef}
          className={[
            styles.scroll,
            isFit && styles['is-fit'],
            isListLocked && styles['is-loading'],
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <Skeleton
            loading={loading}
            fallback={
              <ul role="list">
                {SKELETON_KEYS.map((key) => (
                  <li key={key} className={styles.placeholder}>
                    <span className={styles.info}>
                      <span className={`${styles.name} skeleton`} />
                      <span className={`${styles.address} skeleton`} />
                      <span className={`${styles.text} skeleton`} />
                    </span>
                  </li>
                ))}
              </ul>
            }
            className={styles.skeleton}
            onEnd={() => setIsListLocked(false)}
          >
            {hasResults ? (
              <>
                {groups.map(({ type, title, items }) => (
                  <div key={type} className={styles.group}>
                    <h3
                      id={`${groupId}-${type}`}
                      className={styles['group-title']}
                    >
                      {title}
                    </h3>
                    <ul role="list" aria-labelledby={`${groupId}-${type}`}>
                      {items.map(({ id, name, address, jibun, distance }) => (
                        <li key={id}>
                          <button
                            ref={(element) => {
                              if (element) resultRefs.current.set(id, element);

                              return () => {
                                resultRefs.current.delete(id);
                              };
                            }}
                            type="button"
                            className={styles.result}
                            onClick={() => handleSelect(id)}
                          >
                            <span className={styles.info}>
                              <span className={styles.name}>
                                {renderName(name, keyword)}
                              </span>
                              {address && (
                                <span className={styles.address}>
                                  {address}
                                </span>
                              )}
                              {jibun && (
                                <span className={styles.jibun}>
                                  <span className={styles.badge}>
                                    {JIBUN_LABEL}
                                  </span>
                                  <span className={styles.text}>{jibun}</span>
                                </span>
                              )}
                            </span>
                            {distance !== undefined && (
                              <span className={styles.distance}>
                                {`${distance.toFixed(1)}km`}
                              </span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {hasMore && (
                  <div className={styles.more}>
                    <MoreButton
                      ref={(element) => {
                        moreRef.current = element;
                      }}
                      onClick={handleMore}
                    >
                      {MORE_LABEL}
                    </MoreButton>
                  </div>
                )}
              </>
            ) : (
              (error || keyword) && (
                <div className={styles.empty}>
                  {error ? (
                    <Empty
                      type="error"
                      title={ERROR_TITLE}
                      message={ERROR_MESSAGE}
                    />
                  ) : (
                    <Empty
                      keyword={keyword}
                      title={EMPTY_TITLE}
                      message={EMPTY_MESSAGE}
                    />
                  )}
                </div>
              )
            )}
          </Skeleton>
        </div>
      </div>
    </div>,
    document.body,
  );
}
