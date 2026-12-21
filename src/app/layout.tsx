import type { Metadata } from 'next';
import ViewportHeight from '@/components/ViewportHeight';
import { aggro, pretendard } from './fonts';
import '@/styles/global.scss';

export const metadata: Metadata = {
  title: '내 주변 주유소',
  description: '현재 위치 주변 최저가 주유소 · 전기 충전소 찾기',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${aggro.variable}`}>
      <body>
        <ViewportHeight />
        {children}
      </body>
    </html>
  );
}
