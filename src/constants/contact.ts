// src/constants/contact.ts

// 입력칸 글자 수 제한
export const CONTACT_LENGTH = Object.freeze({
  name: { min: 2, max: 10 },
  email: { max: 254 },
  message: { min: 10, max: 200 },
});
