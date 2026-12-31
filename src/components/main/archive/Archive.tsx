// src/components/main/archive/Archive.tsx

import Image, { type StaticImageData } from 'next/image';
import SvgIcon from '@/components/icon/SvgIcon';
import archive from '@/data/archive.json';
import styles from './Archive.module.scss';

// 썸네일 폴더 일괄 로드
const IMAGES = import.meta.glob<StaticImageData>('./archive-*.png', {
  base: '../../../assets/images/main',
  import: 'default',
  eager: true,
});
// 제목 id
const TITLE_ID = 'archive-title';
// 작업 종류 탭
const TABS = Object.freeze([
  { category: null, label: '전체' },
  { category: 'project', label: '프로젝트' },
  { category: 'ai', label: 'AI 작업' },
]);
// 선택된 탭 순서
const SELECTED_TAB_INDEX = 0;
// 선택된 카드 순서
const ACTIVE_ITEM_INDEX = 0;
// 1024 이상 카드 너비 px
const ITEM_PC_WIDTH = 380;
// 1023 이하 카드 너비 vw
const ITEM_DEFAULT_WIDTH = 80;
// PC 시작 화면 너비 px
const PC_SCREEN = 1024;
// 썸네일 srcset 선택 기준 너비
const IMAGE_SIZES = `(min-width: ${PC_SCREEN}px) ${ITEM_PC_WIDTH}px, ${ITEM_DEFAULT_WIDTH}vw`;

// 탭별 카드 수
function countItems(category: string | null) {
  return category
    ? archive.filter((item) => item.category === category).length
    : archive.length;
}

export default function Archive() {
  // 데이터 없음 예외 처리
  if (archive.length === 0) {
    return null;
  }

  return (
    <section id="archive" className={styles.archive} aria-labelledby={TITLE_ID}>
      <div className={styles.body}>
        <h2 id={TITLE_ID} className={styles.title}>
          Archive
        </h2>
        <div className={styles.tabs} role="group" aria-label="작업 종류">
          {TABS.map((tab, index) => {
            const isSelected = index === SELECTED_TAB_INDEX;

            return (
              <button
                key={tab.label}
                type="button"
                className={[styles.tab, isSelected && styles['is-selected']]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={isSelected}
              >
                <span className={styles['tab-text']}>{tab.label}</span>{' '}
                <span className={styles['tab-count']}>
                  {countItems(tab.category)}
                </span>
              </button>
            );
          })}
        </div>
        <ul role="list" className={styles.list} aria-label="작업 목록">
          {archive.map((item, index) => {
            const image = IMAGES[`./${item.image}`];

            return (
              <li
                key={item.url}
                className={[
                  styles.item,
                  index === ACTIVE_ITEM_INDEX && styles['is-active'],
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <a
                  className={styles.link}
                  href={item.url}
                  target="_blank"
                  rel="noopener"
                >
                  <div className={styles.thumbnail}>
                    {image && (
                      <Image
                        className={styles.image}
                        src={image}
                        alt=""
                        sizes={IMAGE_SIZES}
                      />
                    )}
                  </div>
                  <h3 className={styles.name}>{item.title}</h3>
                  <p className={styles.description}>{item.description}</p>
                  <div className={styles.more}>
                    <span className={styles['more-text']}>사이트 보기</span>
                    <SvgIcon
                      name="external-link-line"
                      className={styles['more-icon']}
                    />
                    <span className="sr-only"> 새 창 열림</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="이전 작업"
            disabled={ACTIVE_ITEM_INDEX === 0}
          >
            <SvgIcon name="arrow-left-line" className={styles['arrow-icon']} />
          </button>
          <p className={styles.count}>
            <span className={styles.current}>{ACTIVE_ITEM_INDEX + 1}</span> /{' '}
            {archive.length}
          </p>
          <button
            type="button"
            className={styles.arrow}
            aria-label="다음 작업"
            disabled={ACTIVE_ITEM_INDEX === archive.length - 1}
          >
            <SvgIcon name="arrow-right-line" className={styles['arrow-icon']} />
          </button>
        </div>
      </div>
    </section>
  );
}
