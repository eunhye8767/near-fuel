// src/components/station-item/StationItem.tsx

import TileButton from '@/components/button/TileButton';
import styles from './StationItem.module.scss';

interface StationItemProps {
  // gas 주유소, ev 충전소
  target: 'gas' | 'ev';
  name: string;
  // km 단위, 내 위치를 모르면 미전달
  distance?: number;
  address: string;
  // gas 가격, ev 최대 출력
  value: number;
  // 카카오맵 길찾기 주소
  href: string;
  selected?: boolean;
  onSelect: () => void;
  className?: string;
}

// target별 value 앞뒤 문구
const VALUE_TEXTS = Object.freeze({
  gas: { prefix: '', suffix: '원/ℓ' },
  ev: { prefix: '최대 ', suffix: 'kW' },
});

export default function StationItem({
  target,
  name,
  distance,
  address,
  value,
  href,
  selected = false,
  onSelect,
  className,
}: StationItemProps) {
  const { prefix, suffix } = VALUE_TEXTS[target];

  return (
    <div
      className={[
        styles.stationitem,
        selected && styles['is-selected'],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        aria-pressed={selected}
        className={styles['select-button']}
        onClick={onSelect}
      >
        <span className={styles.name}>{name}</span>
        <span className={styles.location}>
          {distance !== undefined && (
            <span
              className={styles.distance}
            >{`${distance.toFixed(1)}km`}</span>
          )}
          <span className={styles.address}>
            <span className={styles.text}>{address}</span>
          </span>
        </span>
        <span className={styles.value}>
          {`${prefix}${value.toLocaleString('ko-KR')}${suffix}`}
        </span>
      </button>
      <TileButton
        as="a"
        href={href}
        target="_blank"
        aria-label={`${name} 길찾기`}
      >
        길찾기
      </TileButton>
    </div>
  );
}
