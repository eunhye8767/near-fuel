// src/components/main/about/AboutContent.tsx

'use client';

import { useState } from 'react';
import styles from './About.module.scss';
import AboutHeading from './AboutHeading';
import AboutInfo from './AboutInfo';
import AboutIntro from './AboutIntro';

export default function AboutContent() {
  // About me 글씨 완료 여부
  const [isWritten, setIsWritten] = useState(false);
  // 소개 글 등장 완료 여부
  const [isIntroFinished, setIsIntroFinished] = useState(false);

  return (
    <div className={styles.content}>
      <AboutHeading onWritten={() => setIsWritten(true)} />
      <div className={styles.body}>
        <AboutIntro
          isWritten={isWritten}
          onFinished={() => setIsIntroFinished(true)}
        />
        <AboutInfo isIntroFinished={isIntroFinished} />
      </div>
    </div>
  );
}
