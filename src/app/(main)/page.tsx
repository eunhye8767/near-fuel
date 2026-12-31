import type { Metadata } from 'next';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'UI 개발자 이은혜 포트폴리오',
};

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <main></main>
      </div>
    </div>
  );
}
