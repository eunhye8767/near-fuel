// src/components/main/about/About.tsx

import SvgIcon from '@/components/icon/SvgIcon';
import about from '@/data/about.json';
import styles from './About.module.scss';
import AboutHeading from './AboutHeading';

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
      <div className={styles.content}>
        <AboutHeading />
        <div className={styles.body}>
          <div className={styles.intro}>
            <div className={styles.profile}>
              <p className={styles.greeting}>
                안녕하세요.
                <br />
                <b className={styles['greeting-name']}>이은혜</b>입니다.
              </p>
              <a
                className={styles.resume}
                href={about.resume.href}
                target="_blank"
                rel="noopener"
              >
                {about.resume.labels.map((label, index) => (
                  <span key={label} className={styles['resume-text']}>
                    {index > 0 && ' '}
                    {label}
                  </span>
                ))}
                <SvgIcon
                  name="external-link-line"
                  className={styles['resume-icon']}
                />
                <span className="sr-only"> 새 창 열림</span>
              </a>
            </div>
            <div className={styles.description}>
              {about.descriptions.map((text) => (
                <p key={text} className={styles['description-text']}>
                  {text}
                </p>
              ))}
            </div>
          </div>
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
        </div>
      </div>
    </section>
  );
}
