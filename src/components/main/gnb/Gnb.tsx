// src/components/main/gnb/Gnb.tsx

'use client';

import type { MouseEvent } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import menu from '@/data/menu.json';
import { useActiveSection } from '@/hooks/useActiveSection';
import styles from './Gnb.module.scss';

export default function Gnb() {
  const [activeId, selectId] = useActiveSection(menu.map((item) => item.name));

  // 클릭한 메뉴를 현재 메뉴로 지정, 보조 키 조합 클릭 제외
  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string | null,
  ) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    selectId(id);
  };

  return (
    <header className={styles.gnb}>
      <nav className={styles.nav} aria-label="주 메뉴">
        <a
          className={styles.home}
          href="#top"
          aria-label="홈"
          onClick={(event) => handleClick(event, null)}
        >
          <SvgIcon name="home-fill" className={styles.icon} />
        </a>
        <ul className={styles.menu}>
          {menu.map((item) => {
            const isActive = item.name === activeId;

            return (
              <li
                key={item.name}
                className={styles.item}
                data-hidden-narrow={item.hiddenNarrow ? '' : undefined}
              >
                <a
                  className={[styles.link, isActive && styles['is-active']]
                    .filter(Boolean)
                    .join(' ')}
                  href={`#${item.name}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleClick(event, item.name)}
                >
                  <span className={styles.text}>{item.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
