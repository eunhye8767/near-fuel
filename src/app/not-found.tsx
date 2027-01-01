// src/app/not-found.tsx

import type { Metadata } from 'next';
import Link from 'next/link';
import HoleBall from '@/assets/images/motion/hole-ball.svg';
import styles from './not-found.module.scss';

const TITLE = '페이지를 찾을 수 없습니다';

export const metadata: Metadata = {
  title: TITLE,
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{TITLE}</h1>
      <p className={styles.description}>주소가 바뀌었거나 없는 페이지입니다.</p>
      <Link className={styles.link} href="/">
        메인으로
      </Link>
      <HoleBall className={styles.image} aria-hidden="true" />
    </main>
  );
}
