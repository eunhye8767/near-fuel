// src/components/main/about/About.tsx

import styles from './About.module.scss';
import AboutContent from './AboutContent';

export default function About() {
  return (
    <section className={styles.about}>
      <AboutContent />
    </section>
  );
}
