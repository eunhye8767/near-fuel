// src/app/api/contact/route.ts

import { Resend } from 'resend';
import {
  validateContact,
  type ContactValues,
} from '@/components/main/contact/validate';

// 보내는 사람
const SENDER = 'Portfolio <onboarding@resend.dev>';
// 메일 전송 제한 시간 ms
const SEND_TIMEOUT = 10000;
// 줄바꿈과 제어 문자
const CONTROL_PATTERN = /[\p{Cc}\u2028\u2029]+/gu;

// 본문 형식과 값의 타입 확인
function isContactValues(body: unknown): body is ContactValues {
  if (typeof body !== 'object' || body === null) return false;

  const { name, email, message, agree } = body as Record<string, unknown>;

  return (
    typeof name === 'string' &&
    typeof email === 'string' &&
    typeof message === 'string' &&
    typeof agree === 'boolean'
  );
}

// JSON 본문의 입력값 읽기
async function readValues(request: Request) {
  const isJson = request.headers
    .get('content-type')
    ?.startsWith('application/json');

  if (!isJson) return null;

  try {
    const body: unknown = await request.json();

    return isContactValues(body) ? body : null;
  } catch {
    return null;
  }
}

// 메일 전송 후 오류 종류 반환
async function sendMail(
  { name, email, message }: ContactValues,
  apiKey: string,
  receiver: string,
) {
  const signal = AbortSignal.timeout(SEND_TIMEOUT);

  try {
    const { error } = await new Resend(apiKey).emails.send(
      {
        from: SENDER,
        to: receiver,
        replyTo: email.trim(),
        subject: `[포트폴리오] ${name.trim()}님의 제안`,
        text: [
          `이름: ${name.trim()}`,
          `이메일: ${email.trim()}`,
          `제안 내용: ${message.trim()}`,
        ].join('\n'),
      },
      { signal },
    );

    if (!error) return null;

    return signal.aborted ? 'timeout' : error.name;
  } catch (error) {
    return error instanceof Error ? error.name : 'unknown';
  }
}

export async function POST(request: Request) {
  const body = await readValues(request);

  if (!body) return new Response(null, { status: 400 });

  const values = { ...body, name: body.name.replace(CONTROL_PATTERN, ' ') };
  const isValid = Object.values(validateContact(values)).every(Boolean);

  if (!isValid) return new Response(null, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const receiver = process.env.CONTACT_TO_EMAIL;
  const errorType =
    apiKey && receiver
      ? await sendMail(values, apiKey, receiver)
      : 'missing_env';

  if (errorType) {
    console.error(`제안 메일 전송 실패: ${errorType}`);

    return new Response(null, { status: 500 });
  }

  return new Response(null, { status: 200 });
}
