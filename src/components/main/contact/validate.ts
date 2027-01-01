// src/components/main/contact/validate.ts

import { CONTACT_LENGTH } from '@/constants/contact';

// 영문 도메인의 이메일 형식
const EMAIL_PATTERN =
  /^[a-z\d!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z\d!#$%&'*+/=?^_`{|}~-]+)*@(?:(?!xn--)[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/i;

export interface ContactValues {
  name: string;
  email: string;
  message: string;
  // 수집 동의 여부
  agree: boolean;
}

// 입력 조건별 충족 여부
export function validateContact({
  name,
  email,
  message,
  agree,
}: ContactValues): Record<keyof ContactValues, boolean> {
  const nameLength = name.trim().length;
  const trimmedEmail = email.trim();

  return {
    name:
      nameLength >= CONTACT_LENGTH.name.min &&
      nameLength <= CONTACT_LENGTH.name.max,
    email:
      trimmedEmail.length <= CONTACT_LENGTH.email.max &&
      EMAIL_PATTERN.test(trimmedEmail),
    message:
      message.trim().length >= CONTACT_LENGTH.message.min &&
      message.length <= CONTACT_LENGTH.message.max,
    agree,
  };
}
