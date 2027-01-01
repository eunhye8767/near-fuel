// src/components/main/contact/Contact.tsx

'use client';

import { Fragment, type SubmitEvent } from 'react';
import { useImmer } from 'use-immer';
import SvgIcon from '@/components/icon/SvgIcon';
import { CONTACT_LENGTH } from '@/constants/contact';
import { validateContact, type ContactValues } from './validate';
import styles from './Contact.module.scss';

// 제목 id
const TITLE_ID = 'contact-title';
// 초기 입력값
const INITIAL_VALUES: ContactValues = Object.freeze({
  name: '',
  email: '',
  message: '',
  agree: false,
});
// 이름, 이메일 입력칸
const IDENTITY_FIELDS = Object.freeze([
  {
    name: 'name',
    type: 'text',
    label: '이름',
    placeholder: '이름',
    maxLength: CONTACT_LENGTH.name.max,
  },
  {
    name: 'email',
    type: 'email',
    label: '이메일',
    placeholder: 'email@ex.com',
    maxLength: CONTACT_LENGTH.email.max,
  },
] as const);
// 입력 조건
const RULES = Object.freeze([
  { name: 'name', text: `이름 ${CONTACT_LENGTH.name.min}자 이상` },
  { name: 'email', text: '이메일 형식' },
  { name: 'message', text: `제안 내용 ${CONTACT_LENGTH.message.min}자 이상` },
  { name: 'agree', text: '수집 동의' },
] as const);

// 입력칸 id
function getFieldId(name: string) {
  return `contact-${name}`;
}

// 입력 조건 id
function getRuleId(name: string) {
  return `contact-${name}-rule`;
}

export default function Contact() {
  const [values, updateValues] = useImmer(INITIAL_VALUES);
  // 입력 조건별 충족 여부
  const validity = validateContact(values);
  const isValid = Object.values(validity).every(Boolean);
  // 한글 조합 중 초과분을 제외한 글자 수
  const messageCount = Math.min(
    values.message.length,
    CONTACT_LENGTH.message.max,
  );

  const handleTextChange = (
    name: Exclude<keyof ContactValues, 'agree'>,
    value: string,
  ) => {
    updateValues((draft) => {
      draft[name] = value;
    });
  };
  const handleAgreeChange = (isChecked: boolean) => {
    updateValues((draft) => {
      draft.agree = isChecked;
    });
  };
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section id="contact" className={styles.contact} aria-labelledby={TITLE_ID}>
      <h2 id={TITLE_ID} className="sr-only">
        제안 보내기
      </h2>
      <div className={styles.body}>
        <form className={styles.form} noValidate onSubmit={handleSubmit}>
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
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  autoComplete="off"
                  required
                  aria-describedby={getRuleId(field.name)}
                  onChange={(event) =>
                    handleTextChange(field.name, event.target.value)
                  }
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
                value={values.message}
                placeholder="제안 내용"
                maxLength={CONTACT_LENGTH.message.max}
                autoComplete="off"
                required
                aria-describedby={getRuleId('message')}
                onChange={(event) =>
                  handleTextChange('message', event.target.value)
                }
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
                    checked={values.agree}
                    required
                    onChange={(event) =>
                      handleAgreeChange(event.target.checked)
                    }
                  />
                  <SvgIcon name="check-line" className={styles['agree-icon']} />
                </span>
                <span className={styles['agree-text']}>
                  답장용 이름·이메일 수집 동의 (3개월)
                </span>
              </label>
              <p className={styles.count}>
                <span className="sr-only">입력한 글자 수 </span>
                {messageCount}/{CONTACT_LENGTH.message.max}
              </p>
            </div>
          </div>
          <button
            className={styles.submit}
            type="submit"
            aria-disabled={!isValid || undefined}
          >
            제안 보내기
          </button>
          <ul role="list" className={styles.rules} aria-label="입력 조건">
            {RULES.map((rule) => (
              <li
                key={rule.name}
                id={getRuleId(rule.name)}
                className={[
                  styles.rule,
                  validity[rule.name] && styles['is-valid'],
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <SvgIcon name="check-line" className={styles['rule-icon']} />
                <span className={styles['rule-text']}>{rule.text}</span>
                <span className="sr-only">
                  {validity[rule.name] ? ' 충족됨' : ' 충족 안 됨'}
                </span>
              </li>
            ))}
          </ul>
        </form>
      </div>
    </section>
  );
}
