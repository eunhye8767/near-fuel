// src/components/empty/Empty.tsx

import type { MouseEventHandler } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Empty.module.scss';

interface EmptyButton {
  label: string;
  // 파일명
  icon?: string;
  // motion 폴더 사용
  motion?: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

interface EmptyProps {
  // empty 결과 없음, error 오류
  type?: 'empty' | 'error';
  // motion 폴더 파일명, 제목 위 표시
  icon?: string;
  // 줄바꿈 \n
  title: string;
  // 제목 강조 키워드
  highlight?: string;
  // 줄바꿈 \n
  message?: string;
  // 제목에 표시할 검색어
  keyword?: string;
  button?: EmptyButton;
}

// 결과 없음, 오류별 role
const ROLES = Object.freeze({ empty: 'status', error: 'alert' });
// 오류 화면 아이콘
const ERROR_ICON = 'map-route';

// 제목 키워드 강조 표시
function renderTitle(title: string, highlight?: string) {
  const index = highlight ? title.indexOf(highlight) : -1;

  if (!highlight || index === -1) return title;

  return (
    <>
      {title.slice(0, index)}
      <span className={styles.keyword}>{highlight}</span>
      {title.slice(index + highlight.length)}
    </>
  );
}

export default function Empty({
  type = 'empty',
  icon,
  title,
  highlight,
  message,
  keyword,
  button,
}: EmptyProps) {
  const iconName = type === 'error' ? ERROR_ICON : icon;

  return (
    <div
      role={ROLES[type]}
      data-type={type !== 'empty' ? type : undefined}
      className={styles.empty}
    >
      {iconName && (
        <SvgIcon name={iconName} motion noShrink className={styles.icon} />
      )}
      <p className={styles.title}>
        {keyword && (
          <>
            <span className={styles.keyword}>{`'${keyword}'`}</span>
            <br />
          </>
        )}
        {renderTitle(title, highlight)}
      </p>
      {message && <p className={styles.message}>{message}</p>}
      {button && (
        <button
          type="button"
          className={styles.button}
          onClick={button.onClick}
        >
          {button.icon && (
            <SvgIcon
              name={button.icon}
              motion={button.motion}
              noShrink
              className={styles['button-icon']}
            />
          )}
          <span className={styles['button-text']}>{button.label}</span>
        </button>
      )}
    </div>
  );
}
