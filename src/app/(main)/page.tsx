import type { Metadata } from 'next';
import About from '@/components/main/about/About';
import Archive from '@/components/main/archive/Archive';
import Contact from '@/components/main/contact/Contact';
import Footer from '@/components/main/footer/Footer';
import Gnb from '@/components/main/gnb/Gnb';
import Hero from '@/components/main/hero/Hero';
import SideProject from '@/components/main/side-project/SideProject';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'UI 개발자 이은혜 포트폴리오',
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
          </SideProject>
        </main>
        <Footer />
      </div>
    </div>
  );
}
