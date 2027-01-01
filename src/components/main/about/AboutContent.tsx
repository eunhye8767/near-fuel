// src/components/main/about/AboutContent.tsx

'use client';

import { useState, type ReactNode } from 'react';
import styles from './About.module.scss';
import AboutHeading from './AboutHeading';
import AboutIntro from './AboutIntro';

interface AboutContentProps {
  // 소개 아래에 표시할 콘텐츠
  children: ReactNode;
}

export default function AboutContent({ children }: AboutContentProps) {
  // About me 글씨 완료 여부
  const [isWritten, setIsWritten] = useState(false);

  return (
    <div className={styles.content}>
      <AboutHeading onWritten={() => setIsWritten(true)} />
      <div className={styles.body}>
        <AboutIntro isWritten={isWritten} />
        {children}
      </div>
    </div>
  );
}
