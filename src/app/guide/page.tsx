// src/app/guide/page.tsx

import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import CopyButton, { CopyToast } from './_components/CopyButton';
import GuideAccordion from './_components/GuideAccordion';
import { COMMON_ITEMS } from './_data/common';
import { SCREEN_ITEMS } from './_data/screens';
import {
  STATUS,
  STATUS_LABEL,
  VIEW_TYPE_LABEL,
  calcStats,
  type CommonItem,
  type IaItem,
  type ScreenItem,
  type Status,
} from './ia';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: '화면산출물 | 내 주변 주유소',
};

interface Column<T extends IaItem = IaItem> {
  label: string;
  // 미지정 시 남은 너비
  width?: string;
  className?: string;
  // 메서드 표기, 표별 항목 타입 허용
  render(item: T, num: number, prev?: T): ReactNode;
}

interface Group<T extends IaItem = IaItem> {
  title: string;
  items: T[];
  columns: Column<T>[];
}

// 이전 행과 같은 값 시각적 숨김
function hideRepeat(value: string, repeated: boolean) {
  return repeated ? <span className="sr-only">{value}</span> : value;
}

function UrlCell({ item }: { item: IaItem }) {
  if (!item.url) return null;

  // 이름이 같은 줄 구분용
  const label = (
    'depth1' in item
      ? [item.depth1, item.depth2, item.depth3]
      : [item.name, item.detail]
  )
    .filter(Boolean)
    .join(' > ');

  return (
    <div className={styles.url}>
      {item.status === STATUS.done ? (
        <Link href={item.url} target="_blank" prefetch={false}>
          {item.url}
        </Link>
      ) : (
        <span>{item.url}</span>
      )}
      <CopyButton
        label={label}
        url={item.url}
        disabled={item.status === STATUS.deleted}
      />
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={styles.badge} data-status={status}>
      {STATUS_LABEL[status]}
    </span>
  );
}

// 표 공통 열 정의
const COLUMN = {
  num: {
    label: 'No',
    width: '4%',
    className: styles.center,
    render: (_, num) => num,
  },
  url: {
    label: '경로',
    width: '27%',
    render: (item) => <UrlCell item={item} />,
  },
  status: {
    label: '상태',
    width: '6%',
    className: styles.center,
    render: (item) => <StatusBadge status={item.status} />,
  },
  completedAt: {
    label: '완료일',
    width: '7%',
    className: styles.center,
    render: (item) => item.completedAt,
  },
  note: { label: '비고', className: styles.note, render: (item) => item.note },
} satisfies Record<string, Column>;

// 구분별 표 정의
const GROUPS: Group[] = [
  {
    title: '공통',
    items: COMMON_ITEMS,
    columns: [
      COLUMN.num,
      {
        label: '구분',
        width: '8.5%',
        render: (item, _, prev) =>
          hideRepeat(item.category, prev?.category === item.category),
      },
      {
        label: '이름',
        width: '12.75%',
        render: (item, _, prev) =>
          hideRepeat(item.name, prev?.name === item.name),
      },
      { label: '상세', width: '12.75%', render: (item) => item.detail },
      COLUMN.url,
      COLUMN.status,
      COLUMN.completedAt,
      COLUMN.note,
    ],
  } satisfies Group<CommonItem>,
  {
    title: '화면',
    items: SCREEN_ITEMS,
    columns: [
      COLUMN.num,
      {
        label: '1단계',
        width: '8.5%',
        render: (item, _, prev) =>
          hideRepeat(item.depth1, prev?.depth1 === item.depth1),
      },
      {
        label: '2단계',
        width: '8.5%',
        render: (item, _, prev) =>
          hideRepeat(
            item.depth2,
            prev?.depth1 === item.depth1 && prev?.depth2 === item.depth2,
          ),
      },
      { label: '3단계', width: '8.5%', render: (item) => item.depth3 },
      {
        label: '유형',
        width: '6%',
        className: styles.center,
        render: (item) => VIEW_TYPE_LABEL[item.viewType],
      },
      COLUMN.url,
      COLUMN.status,
      COLUMN.completedAt,
      COLUMN.note,
    ],
  } satisfies Group<ScreenItem>,
];

interface IaRowProps {
  item: IaItem;
  num: number;
  prev?: IaItem;
  columns: Column[];
}

function IaRow({ item, num, prev, columns }: IaRowProps) {
  return (
    <tr data-deleted={item.status === STATUS.deleted ? '' : undefined}>
      {columns.map(({ label, className, render }) => (
        <td key={label} className={className}>
          {render(item, num, prev)}
        </td>
      ))}
    </tr>
  );
}

export default function GuidePage() {
  const stats = calcStats(GROUPS.flatMap((group) => group.items));
  const counts = [
    { type: 'total', label: '전체', value: stats.total },
    { type: 'ready', label: '대기', value: stats.ready },
    { type: 'progress', label: '진행', value: stats.progress },
    { type: 'done', label: '완료', value: stats.done },
    { type: 'hold', label: '보류', value: stats.hold },
    ...(stats.deleted > 0
      ? [{ type: 'deleted', label: '삭제', value: stats.deleted }]
      : []),
  ];

  return (
    <div className={styles.guide}>
      <header className={styles.header}>
        <h1 className={styles.title}>내 주변 주유소 화면산출물</h1>
      </header>

      <main className={styles.main}>
        <section className={styles.stats} aria-label="전체 현황">
          <dl className={styles.counts}>
            {counts.map(({ type, label, value }) => (
              <div key={type} className={styles.count} data-type={type}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.rate}>
            <label htmlFor="guide-rate">진척률</label>
            <progress id="guide-rate" value={stats.rate} max={100} />
            <strong>{stats.rate}%</strong>
          </div>
        </section>

        <CopyToast>
          <section aria-label="구분별 목록">
            <nav className={styles.nav} aria-label="구분 이동">
              {GROUPS.map(({ title }, index) => (
                <a key={title} href={`#group-${index + 1}`}>
                  {title}
                </a>
              ))}
            </nav>

            {GROUPS.map(({ title, items, columns }, index) => {
              const groupStats = calcStats(items);

              return (
                <div
                  key={title}
                  id={`group-${index + 1}`}
                  className={styles.group}
                >
                  <GuideAccordion
                    title={title}
                    meta={
                      <>
                        <span>
                          전체 <strong>{groupStats.total}</strong>
                        </span>
                        <span>
                          완료 <strong>{groupStats.done}</strong>
                        </span>
                        {groupStats.hold > 0 && (
                          <span>
                            보류 <strong>{groupStats.hold}</strong>
                          </span>
                        )}
                        {groupStats.deleted > 0 && (
                          <span>
                            삭제 <strong>{groupStats.deleted}</strong>
                          </span>
                        )}
                        <span>
                          진척률{' '}
                          <strong data-rate="">{groupStats.rate}%</strong>
                        </span>
                      </>
                    }
                  >
                    <div className={styles.scroll}>
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            {columns.map(({ label, width }) => (
                              <th key={label} scope="col" style={{ width }}>
                                {label}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {items.map((item, itemIndex) => (
                            <IaRow
                              key={`${item.url}-${itemIndex}`}
                              item={item}
                              num={itemIndex + 1}
                              prev={items[itemIndex - 1]}
                              columns={columns}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </GuideAccordion>
                </div>
              );
            })}
          </section>
        </CopyToast>
      </main>
    </div>
  );
}
