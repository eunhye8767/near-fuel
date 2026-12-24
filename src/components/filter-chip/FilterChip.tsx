// src/components/filter-chip/FilterChip.tsx

import type { Ref } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './FilterChip.module.scss';

interface FilterChipProps {
  label: string;
  selected?: boolean;
  // icon 폴더 파일명
  icon?: string;
  // logo 폴더 파일명
  logo?: string;
  onClick?: () => void;
  ref?: Ref<HTMLButtonElement>;
}

export default function FilterChip({
  label,
  selected = false,
  icon,
  logo,
  onClick,
  ref,
}: FilterChipProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      className={[styles.chip, selected && styles['is-selected']]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
    >
      {icon && <SvgIcon name={icon} noShrink />}
      {logo && <SvgIcon name={logo} logo noShrink />}
      <span>{label}</span>
    </button>
  );
}
