// src/components/InlineScript.tsx

'use client';

interface InlineScriptProps {
  // 실행할 스크립트
  html: string;
}

// 하이드레이션 전에 실행하는 스크립트 출력
export default function InlineScript({ html }: InlineScriptProps) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
