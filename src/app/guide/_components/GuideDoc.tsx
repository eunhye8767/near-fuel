// src/app/guide/_components/GuideDoc.tsx

import type { ReactNode } from 'react';
import styles from './GuideDoc.module.scss';

interface GuideDocProps {
  title: string;
  children: ReactNode;
}

export default function GuideDoc({ title, children }: GuideDocProps) {
  return (
    <main className={styles.doc}>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </main>
  );
}
