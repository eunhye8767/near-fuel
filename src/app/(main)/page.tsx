import type { Metadata } from 'next';
import About from '@/components/main/about/About';
import Archive from '@/components/main/archive/Archive';
import Contact from '@/components/main/contact/Contact';
import Footer from '@/components/main/footer/Footer';
import Gnb from '@/components/main/gnb/Gnb';
import Hero from '@/components/main/hero/Hero';
import SideProject from '@/components/main/side-project/SideProject';
import site from '@/data/site.json';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  authors: { name: site.author },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: site.title,
    title: site.title,
    description: site.shareDescription,
  },
  twitter: { card: 'summary_large_image' },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Gnb />
        <main>
          <Hero />
          <About />
          <SideProject>
            <Archive />
            <Contact />
            <Footer />
          </SideProject>
        </main>
      </div>
    </div>
  );
}
