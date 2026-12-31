import type { Metadata } from 'next';
import Gnb from '@/components/main/gnb/Gnb';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'UI 개발자 이은혜 포트폴리오',
};

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Gnb />
        <main></main>
      </div>
    </div>
  );
}
