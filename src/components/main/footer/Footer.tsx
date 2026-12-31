// src/components/main/footer/Footer.tsx

import Image from 'next/image';
import naverBlog from '@/assets/images/logo/naver-blog.png';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Footer.module.scss';

// 외부 링크
const LINKS = Object.freeze([
  { name: 'GitHub', url: 'https://github.com/eunhye8767', logo: 'github' },
  {
    name: '네이버 블로그',
    url: 'https://blog.naver.com/hyunsoul1004',
    image: naverBlog,
  },
]);

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.body}>
        <p className={styles.copyright}>© 2027 이은혜</p>
        <ul role="list" className={styles.links} aria-label="외부 링크">
          {LINKS.map((link) => (
            <li key={link.name}>
              <a
                className={styles.link}
                href={link.url}
                target="_blank"
                rel="noopener"
              >
                {link.image ? (
                  <Image
                    className={styles['logo-image']}
                    src={link.image}
                    alt=""
                  />
                ) : (
                  <SvgIcon
                    name={link.logo}
                    logo
                    className={styles['logo-icon']}
                  />
                )}
                <span className="sr-only">{link.name} 새 창 열림</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
