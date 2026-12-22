// src/app/guide/layout.tsx

import type { Metadata } from 'next';
import '@/styles/guide.scss';

export const metadata: Metadata = {
  // 가이드 하위 전체 검색엔진 노출 제외
  robots: { index: false, follow: false },
};

export default function GuideLayout({ children }: LayoutProps<'/guide'>) {
  return children;
}
