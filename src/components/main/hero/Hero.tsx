// src/components/main/hero/Hero.tsx

import styles from './Hero.module.scss';
import HeroEditor from './HeroEditor';
import HeroTitle from './HeroTitle';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.visual}>
        <HeroTitle />
      </div>
      <HeroEditor />
    </section>
  );
}
