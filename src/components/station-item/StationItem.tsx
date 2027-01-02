// src/components/station-item/StationItem.tsx

import TileButton from '@/components/button/TileButton';
import styles from './StationItem.module.scss';

export interface StationItemBaseProps {
  // gas 주유소, ev 충전소
  target: 'gas' | 'ev';
  name: string;
  // 거리 km
  distance?: number;
  address?: string;
  // gas 가격, ev 최대 출력
  value: number;
  // 카카오맵 길찾기 주소
  href: string;
  selected?: boolean;
  onSelect: () => void;
  className?: string;
}

// 로딩 여부에 따른 props 타입
type StationItemProps =
  | (StationItemBaseProps & { loading?: false })
  | (Partial<StationItemBaseProps> & { loading: true });

const DIRECTIONS_TEXT = '길찾기';

// 주유소, 충전소별 값 앞뒤 문구
const VALUE_TEXTS = Object.freeze({
  gas: { prefix: '', suffix: '원/ℓ' },
  ev: { prefix: '최대 ', suffix: 'kW' },
});

export default function StationItem(props: StationItemProps) {
  if (props.loading) {
    return (
      <div
        aria-hidden="true"
        className={[styles.stationitem, props.className]
          .filter(Boolean)
          .join(' ')}
      >
        <span className={styles['select-button']}>
          <span className={`${styles.name} skeleton`} />
          <span className={`${styles.text} skeleton`} />
          <span className={`${styles.value} skeleton`} />
        </span>
        <TileButton as="a" data-shape="box" className="skeleton">
          {DIRECTIONS_TEXT}
        </TileButton>
      </div>
    );
  }

  const {
    target,
    name,
    distance,
    address,
    value,
    href,
    selected = false,
    onSelect,
    className,
  } = props;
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
        className={`${styles['select-button']} ${styles['is-selectable']}`}
        onClick={onSelect}
      >
        <span className={styles.name}>{name}</span>
        {(distance !== undefined || address) && (
          <span className={styles.location}>
            {distance !== undefined && (
              <span
                className={styles.distance}
              >{`${distance.toFixed(1)}km`}</span>
            )}
            {address && (
              <span className={styles.address}>
                <span className={styles.text}>{address}</span>
              </span>
            )}
          </span>
        )}
        <span className={styles.value}>
          {`${prefix}${value.toLocaleString('ko-KR')}${suffix}`}
        </span>
      </button>
      <TileButton
        as="a"
        href={href}
        target="_blank"
        aria-label={`${name} ${DIRECTIONS_TEXT}`}
      >
        {DIRECTIONS_TEXT}
      </TileButton>
    </div>
  );
}
