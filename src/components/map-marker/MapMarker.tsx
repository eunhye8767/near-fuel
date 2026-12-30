// src/components/map-marker/MapMarker.tsx

import SvgIcon from '@/components/icon/SvgIcon';
import styles from './MapMarker.module.scss';

export type MapMarkerItem = {
  // gas 주유소, ev 충전소
  target: 'gas' | 'ev';
  name: string;
  // gas 가격, ev 최대 출력
  value: number;
} & (
  | {
      // icon 폴더 파일명
      icon: string;
      logo?: never;
    }
  | {
      icon?: never;
      // logo 폴더 파일명
      logo: string;
    }
);

type MapMarkerProps = MapMarkerItem & {
  selected?: boolean;
  onSelect: () => void;
};

// 주유소, 충전소별 표시 문구
const VALUE_TEXTS = Object.freeze({
  gas: { suffix: '', labelPrefix: '', labelSuffix: ' 원' },
  ev: { suffix: 'kW', labelPrefix: '최대 ', labelSuffix: 'kW' },
});

export default function MapMarker(props: MapMarkerProps) {
  const { target, name, value, selected = false, onSelect } = props;
  const { suffix, labelPrefix, labelSuffix } = VALUE_TEXTS[target];
  const number = value.toLocaleString('ko-KR');

  return (
    <div
      className={[styles.mapmarker, selected && styles['is-selected']]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        aria-pressed={selected}
        aria-label={`${name} ${labelPrefix}${number}${labelSuffix}`}
        className={styles.bubble}
        onClick={onSelect}
      >
        {`${number}${suffix}`}
        <svg className={styles.tail} viewBox="0 0 20 12" aria-hidden="true">
          <path d="M1 0L7.6 9Q10 12 12.4 9L19 0" />
        </svg>
      </button>
      <span aria-hidden="true" className={styles.symbol}>
        <SvgIcon
          name={props.icon ?? props.logo}
          logo={props.logo !== undefined}
          className={styles.icon}
        />
      </span>
    </div>
  );
}
