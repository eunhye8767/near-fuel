// src/components/main/about/About.tsx

import about from '@/data/about.json';
import styles from './About.module.scss';
import AboutContent from './AboutContent';

// 기술, 도구 목록
const LISTS = Object.freeze([
  {
    title: 'SKILLS',
    items: about.skills,
    // 768 이상 열 개수
    columns: 2,
  },
  { title: 'TOOLS', items: about.tools },
]);

export default function About() {
  return (
    <section className={styles.about}>
      <AboutContent>
        <div className={styles.info}>
          <div>
            <h3 className={styles.subtitle}>CONTACT</h3>
            <dl className={styles.contact}>
              {about.contacts.map((contact) => (
                <div key={contact.term} className={styles['contact-item']}>
                  <dt className={styles.term}>{contact.term}</dt>
                  <dd>
                    <a
                      className={styles.link}
                      href={contact.href}
                      target={contact.newWindow ? '_blank' : undefined}
                      rel={contact.newWindow ? 'noopener' : undefined}
                    >
                      {contact.text}
                      {contact.newWindow && (
                        <span className="sr-only"> 새 창 열림</span>
                      )}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          {LISTS.map((list) => (
            <div key={list.title}>
              <h3 className={styles.subtitle}>{list.title}</h3>
              <ul
                role="list"
                className={styles.list}
                data-columns={list.columns}
              >
                {list.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </AboutContent>
    </section>
  );
}
