import type { Metadata } from 'next';
import QueryProvider from '@/components/QueryProvider';
import ViewportHeight from '@/components/ViewportHeight';
import site from '@/data/site.json';
import { aggro, pretendard, sCoreDream, tvnEnjoystories } from './fonts';
import '@/styles/global.scss';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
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
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
