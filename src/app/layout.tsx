import type { Metadata } from 'next';
import ViewportHeight from '@/components/ViewportHeight';
import { aggro, pretendard, sCoreDream, tvnEnjoystories } from './fonts';
import '@/styles/global.scss';

export const metadata: Metadata = {
  title: '내 주변 주유소',
  description: '현재 위치 주변 최저가 주유소, 전기 충전소 찾기',
  // iOS 자동 링크 방지
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${aggro.variable} ${sCoreDream.variable} ${tvnEnjoystories.variable}`}
    >
      <body>
        <ViewportHeight />
        {children}
      </body>
    </html>
  );
}
