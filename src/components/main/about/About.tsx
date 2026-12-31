// src/components/main/about/About.tsx

import Image from 'next/image';
import profile from '@/assets/images/main/profile.jpg';
import WriteAbout from '@/assets/images/motion/write-about.svg';
import WriteMe from '@/assets/images/motion/write-me.svg';
import SvgIcon from '@/components/icon/SvgIcon';
import about from '@/data/about.json';
import styles from './About.module.scss';

// 사진 최대 너비 px
const PHOTO_MAX_WIDTH = 320;
// 사진이 최대 너비에 도달하는 화면 너비 px
const PHOTO_MAX_SCREEN = 1024;
// 사진 너비의 화면 너비 비율 vw
const PHOTO_VIEWPORT_WIDTH = 44;
// 사진 srcset 선택 기준 너비
const PHOTO_SIZES = `(min-width: ${PHOTO_MAX_SCREEN}px) ${PHOTO_MAX_WIDTH}px, ${PHOTO_VIEWPORT_WIDTH}vw`;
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
      <Image
        className={styles.photo}
        src={profile}
        alt="이은혜 사진"
        sizes={PHOTO_SIZES}
      />
      <div className={styles.content}>
        <div className={styles.heading}>
          <p className={styles.name} aria-hidden="true">
            LEE EUN HYE
          </p>
          <h2 className={styles.title}>
            <span className="sr-only">About me</span>
            <WriteAbout
              className={styles['about-writing']}
              aria-hidden="true"
            />
            <WriteMe className={styles['me-writing']} aria-hidden="true" />
          </h2>
        </div>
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
