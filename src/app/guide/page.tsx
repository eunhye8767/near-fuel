// src/app/guide/page.tsx

import type { Metadata } from 'next';
import Link from 'next/link';
import CopyButton, { CopyToast } from './_components/CopyButton';
import {
  IA_GROUPS,
  STATUS,
  STATUS_LABEL,
  VIEW_TYPE_LABEL,
  calcStats,
  type IaItem,
} from './ia';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: '화면산출물 | 내 주변 주유소',
  // 검색엔진 노출 제외
  robots: { index: false, follow: false },
};

const COLUMNS = [
  { label: '번호', width: '4%' },
  { label: '화면 ID', width: '8.5%' },
  { label: '화면명', width: '12.75%' },
  { label: '내용', width: '12.75%' },
  { label: '유형', width: '6%' },
  { label: 'URL', width: '27%' },
  { label: '상태', width: '6%' },
  { label: '완료일자', width: '7%' },
  { label: '비고', width: '16%' },
];

interface IaRowProps {
  item: IaItem;
  num: number;
}

function IaRow({ item, num }: IaRowProps) {
  const isDeleted = item.status === STATUS.deleted;
  // 화면명이 같은 줄 구분용
  const label = [item.id, item.name, item.detail].filter(Boolean).join(' > ');

  return (
    <tr data-deleted={isDeleted ? '' : undefined}>
      <td className={styles.center}>{num}</td>
      <td>{item.id}</td>
      <td>{item.name}</td>
      <td>{item.detail}</td>
      <td className={styles.center}>{VIEW_TYPE_LABEL[item.viewType]}</td>
      <td>
        {item.url && (
          <div className={styles.url}>
            {item.status === STATUS.done ? (
              <Link href={item.url} target="_blank" prefetch={false}>
                {item.url}
              </Link>
            ) : (
              <span>{item.url}</span>
            )}
            <CopyButton label={label} url={item.url} disabled={isDeleted} />
          </div>
        )}
      </td>
      <td className={styles.center}>
        {item.status !== STATUS.ready && (
          <span className={styles.badge} data-status={item.status}>
            {STATUS_LABEL[item.status]}
          </span>
        )}
      </td>
      <td className={styles.center}>{item.completedAt}</td>
      <td className={styles.note}>{item.note}</td>
    </tr>
  );
}

export default function GuidePage() {
  const stats = calcStats(IA_GROUPS.flatMap((group) => group.items));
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
          <section aria-label="화면 목록">
            <nav className={styles.nav} aria-label="구분 이동">
              {IA_GROUPS.map(({ title }, index) => (
                <a key={title} href={`#group-${index + 1}`}>
                  {title}
                </a>
              ))}
            </nav>

            {IA_GROUPS.map(({ title, items }, index) => {
              const groupStats = calcStats(items);

              return (
                <details
                  key={title}
                  id={`group-${index + 1}`}
                  className={styles.group}
                  open
                >
                  <summary className={styles.summary}>
                    <h2>{title}</h2>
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
                      진척률 <strong data-rate="">{groupStats.rate}%</strong>
                    </span>
                  </summary>

                  <div className={styles.scroll}>
                    <table className={styles.table}>
                      <caption className="sr-only">{title} 목록</caption>
                      <thead>
                        <tr>
                          {COLUMNS.map(({ label, width }) => (
                            <th key={label} scope="col" style={{ width }}>
                              {label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item, itemIndex) => (
                          <IaRow
                            key={`${item.id}-${itemIndex}`}
                            item={item}
                            num={itemIndex + 1}
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              );
            })}
          </section>
        </CopyToast>
      </main>
    </div>
  );
}
