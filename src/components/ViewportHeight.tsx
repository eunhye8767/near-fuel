// src/components/ViewportHeight.tsx

'use client';

import { useEffect } from 'react';

// dvh 미지원 브라우저 주소창 오차 보정용 --vh 노출
export default function ViewportHeight() {
  useEffect(() => {
    const setVh = () => {
      document.documentElement.style.setProperty(
        '--vh',
        `${window.innerHeight * 0.01}px`,
      );
    };

    setVh();
    window.addEventListener('resize', setVh);

    return () => window.removeEventListener('resize', setVh);
  }, []);

  return null;
}
