// src/components/empty/Empty.tsx

import buttonStyles from '@/components/button/Button.module.scss';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Empty.module.scss';

interface EmptyButton {
  label: string;
  // 파일명
  icon?: string;
  // motion 폴더 사용
  motion?: boolean;
  onClick: () => void;
}

interface EmptyProps {
  // empty 결과 없음, error 오류
  type?: 'empty' | 'error';
  // motion 폴더 파일명, 제목 위 표시
  icon?: string;
  // 줄바꿈 \n
  title: string;
  // 제목 안 강조 문자열
  highlight?: string;
  // 줄바꿈 \n
  message?: string;
  // 제목 첫 줄 검색어
  keyword?: string;
  button?: EmptyButton;
  // center 세로 가운데, top 위에서부터
  align?: 'center' | 'top';
}

// type별 알림 role
const ROLES = Object.freeze({ empty: 'status', error: 'alert' });
// 오류 아이콘, icon prop과 관계없이 고정
const ERROR_ICON = 'map-route';

// 첫 번째 일치 1회 강조, 없으면 제목 그대로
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
  align = 'center',
}: EmptyProps) {
  const iconName = type === 'error' ? ERROR_ICON : icon;

  return (
    <div
      role={ROLES[type]}
      data-type={type !== 'empty' ? type : undefined}
      data-align={align !== 'center' ? align : undefined}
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
          className={[buttonStyles.button, styles.button].join(' ')}
          onClick={button.onClick}
        >
          {button.icon && (
            <SvgIcon
              name={button.icon}
              motion={button.motion}
              noShrink
              className={buttonStyles.icon}
            />
          )}
          <span className={buttonStyles.text}>{button.label}</span>
        </button>
      )}
    </div>
  );
}
