// src/components/main/gnb/Gnb.tsx

import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Gnb.module.scss';

const MENUS = Object.freeze([
  { label: 'Projects', href: '#projects' },
  { label: 'Archive', href: '#archive', hiddenNarrow: true },
  { label: 'Contact', href: '#contact' },
]);

export default function Gnb() {
  return (
    <header className={styles.gnb}>
      <nav className={styles.nav} aria-label="주 메뉴">
        <a className={styles.home} href="#top" aria-label="홈">
          <SvgIcon name="home-fill" className={styles.icon} />
        </a>
        <ul className={styles.menu}>
          {MENUS.map((menu) => (
            <li
              key={menu.href}
              className={styles.item}
              data-hidden-narrow={menu.hiddenNarrow ? '' : undefined}
            >
              <a className={styles.link} href={menu.href}>
                <span className={styles.text}>{menu.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
