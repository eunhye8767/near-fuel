// src/components/main/contact/Contact.tsx

import { Fragment } from 'react';
import SvgIcon from '@/components/icon/SvgIcon';
import styles from './Contact.module.scss';

// 제목 id
const TITLE_ID = 'contact-title';
// 이름 최소 글자 수
const NAME_MIN_LENGTH = 2;
// 이름 최대 글자 수
const NAME_MAX_LENGTH = 10;
// 이메일 최대 글자 수
const EMAIL_MAX_LENGTH = 254;
// 제안 내용 최소 글자 수
const MESSAGE_MIN_LENGTH = 10;
// 제안 내용 최대 글자 수
const MESSAGE_MAX_LENGTH = 200;
// 이름, 이메일 입력칸
const IDENTITY_FIELDS = Object.freeze([
  {
    name: 'name',
    type: 'text',
    label: '이름',
    placeholder: '이름',
    maxLength: NAME_MAX_LENGTH,
  },
  {
    name: 'email',
    type: 'email',
    label: '이메일',
    placeholder: 'email@ex.com',
    maxLength: EMAIL_MAX_LENGTH,
  },
]);
// 입력 조건
const RULES = Object.freeze([
  { name: 'name', text: `이름 ${NAME_MIN_LENGTH}자 이상` },
  { name: 'email', text: '이메일 형식' },
  { name: 'message', text: `제안 내용 ${MESSAGE_MIN_LENGTH}자 이상` },
  { name: 'agree', text: '수집 동의' },
]);

// 입력칸 id
function getFieldId(name: string) {
  return `contact-${name}`;
}

// 입력 조건 id
function getRuleId(name: string) {
  return `contact-${name}-rule`;
}

export default function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby={TITLE_ID}>
      <h2 id={TITLE_ID} className="sr-only">
        제안 보내기
      </h2>
      <div className={styles.body}>
        <form className={styles.form} noValidate>
          <div className={styles.identity}>
            {IDENTITY_FIELDS.map((field) => (
              <Fragment key={field.name}>
                <label className="sr-only" htmlFor={getFieldId(field.name)}>
                  {field.label}
                </label>
                <input
                  id={getFieldId(field.name)}
                  className={styles.input}
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  autoComplete="off"
                  required
                  aria-describedby={getRuleId(field.name)}
                />
              </Fragment>
            ))}
          </div>
          <div>
            <label className="sr-only" htmlFor={getFieldId('message')}>
              제안 내용
            </label>
            <div className={styles['message-box']}>
              <textarea
                id={getFieldId('message')}
                className={styles['message-input']}
                name="message"
                placeholder="제안 내용"
                maxLength={MESSAGE_MAX_LENGTH}
                autoComplete="off"
                required
                aria-describedby={getRuleId('message')}
              />
            </div>
            <div className={styles['message-info']}>
              <label className={styles.agree} htmlFor={getFieldId('agree')}>
                <span className={styles['agree-box']}>
                  <input
                    id={getFieldId('agree')}
                    className={styles['agree-input']}
                    type="checkbox"
                    name="agree"
                    required
                  />
                  <SvgIcon name="check-line" className={styles['agree-icon']} />
                </span>
                <span className={styles['agree-text']}>
                  답장용 이름·이메일 수집 동의
                </span>
              </label>
              <p className={styles.count}>
                <span className="sr-only">남은 글자 수 </span>
                {MESSAGE_MAX_LENGTH}/{MESSAGE_MAX_LENGTH}
              </p>
            </div>
          </div>
          <button className={styles.submit} type="submit" disabled>
            제안 보내기
          </button>
          <ul role="list" className={styles.rules} aria-label="입력 조건">
            {RULES.map((rule) => (
              <li
                key={rule.name}
                id={getRuleId(rule.name)}
                className={styles.rule}
              >
                <SvgIcon name="check-line" className={styles['rule-icon']} />
                <span className={styles['rule-text']}>{rule.text}</span>
              </li>
            ))}
          </ul>
        </form>
      </div>
    </section>
  );
}
