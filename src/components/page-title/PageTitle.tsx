// src/components/page-title/PageTitle.tsx

import Select from '@/components/select/Select';
import styles from './PageTitle.module.scss';

interface PageTitleProps {
  // my 내 주변, this 이 주변
  area: 'my' | 'this';
  target: 'gas' | 'ev';
  // km 단위
  radius: '1' | '2' | '3';
  onRadiusChange: (radius: string) => void;
}

const AREA_LABELS = Object.freeze({ my: '내 주변', this: '이 주변' });
const TARGET_LABELS = Object.freeze({ gas: '주유소', ev: '충전소' });
const RADIUS_LABEL = '반경';
const RADIUS_OPTIONS = ['1', '2', '3'].map((radius) => ({
  value: radius,
  label: `${radius}km`,
}));
const NOTICES = Object.freeze({
  gas: '실제 현장 판매가와 다를 수 있습니다.',
  ev: '배터리 상태에 따라 충전 속도가 다를 수 있습니다.',
});

export default function PageTitle({
  area,
  target,
  radius,
  onRadiusChange,
}: PageTitleProps) {
  return (
    <header className={styles.pagetitle}>
      <div className={styles.title}>
        <div className={styles.area}>
          <span className={styles.text}>{AREA_LABELS[area]}</span>
          <Select
            label={RADIUS_LABEL}
            options={RADIUS_OPTIONS}
            value={radius}
            onChange={onRadiusChange}
          />
        </div>
        <div className={`${styles.text} ${styles.target}`}>
          가까운 {TARGET_LABELS[target]}는?
        </div>
      </div>
      <p className={styles.notice}>{NOTICES[target]}</p>
    </header>
  );
}
