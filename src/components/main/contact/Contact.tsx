// src/components/main/contact/Contact.tsx

'use client';

import {
  Fragment,
  useEffect,
  useRef,
  useSyncExternalStore,
  type SubmitEvent,
} from 'react';
import { useMutation } from '@tanstack/react-query';
import { useImmer } from 'use-immer';
import SvgIcon from '@/components/icon/SvgIcon';
import { CONTACT_LENGTH } from '@/constants/contact';
import ContactToast from './ContactToast';
import { validateContact, type ContactValues } from './validate';
import styles from './Contact.module.scss';

// form의 입력칸과 동의
interface ContactElements extends HTMLFormControlsCollection {
  name: HTMLInputElement;
  email: HTMLInputElement;
  message: HTMLTextAreaElement;
  agree: HTMLInputElement;
}

// 제목 id
const TITLE_ID = 'contact-title';
// 요청 제한 시간 ms
const REQUEST_TIMEOUT = 20000;
// 보내는 중 최소 표시 시간 ms
const MIN_PENDING_DURATION = 1500;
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

// 제안 메일 전송 요청
async function requestContact(values: ContactValues) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
  });

  if (!response.ok) throw new Error(`${response.status}`);
}

// 보내는 중 최소 표시 시간까지 대기
function waitPending() {
  return new Promise((resolve) => {
    setTimeout(resolve, MIN_PENDING_DURATION);
  });
}

// 전송 요청과 최소 표시 시간을 모두 마친 결과
async function sendContact(values: ContactValues) {
  const [result] = await Promise.allSettled([
    requestContact(values),
    waitPending(),
  ]);

  if (result.status === 'rejected') throw result.reason;
}

const subscribe = () => () => {};

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  // 전송 중복 방지용 전송 중 여부
  const isSendingRef = useRef(false);
  // 클라이언트 렌더링 여부
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [values, updateValues] = useImmer(INITIAL_VALUES);
  const { mutate, status, isPending } = useMutation({
    mutationFn: sendContact,
    networkMode: 'always',
    onSuccess: () => updateValues(INITIAL_VALUES),
    onSettled: () => {
      isSendingRef.current = false;
    },
  });
  // 입력 조건별 충족 여부
  const validity = validateContact(values);
  const isValid = Object.values(validity).every(Boolean);
  // 한글 조합 중 초과분을 제외한 글자 수
  const messageCount = Math.min(
    values.message.length,
    CONTACT_LENGTH.message.max,
  );

  // 마운트 전에 입력한 값 반영
  useEffect(() => {
    const form = formRef.current;

    if (!form) return;

    const { name, email, message, agree } = form.elements as ContactElements;

    updateValues({
      name: name.value,
      email: email.value,
      message: message.value,
      agree: agree.checked,
    });
  }, [updateValues]);

  const handleTextChange = (
    name: Exclude<keyof ContactValues, 'agree'>,
    value: string,
  ) => {
    updateValues((draft) => {
      draft[name] = value;
    });
  };
  const handleAgreeChange = (isChecked: boolean) => {
    if (isPending) return;

    updateValues((draft) => {
      draft.agree = isChecked;
    });
  };
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValid || isSendingRef.current) return;

    isSendingRef.current = true;
    mutate(values);
  };

  return (
    <section id="contact" className={styles.contact} aria-labelledby={TITLE_ID}>
      <h2 id={TITLE_ID} className="sr-only">
        제안 보내기
      </h2>
      <div className={styles.body}>
        <form
          ref={formRef}
          className={styles.form}
          method="post"
          noValidate
          onSubmit={handleSubmit}
        >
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
                  readOnly={isPending}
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
                readOnly={isPending}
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
            disabled={!isClient}
            aria-disabled={(isClient && (!isValid || isPending)) || undefined}
          >
            {isPending ? (
              <>
                보내는 중
                <span className={styles.dots} aria-hidden="true">
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </span>
              </>
            ) : (
              '제안 보내기'
            )}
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
      {isClient && <ContactToast status={status} />}
    </section>
  );
}
