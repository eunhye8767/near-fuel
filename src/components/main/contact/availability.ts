// src/components/main/contact/availability.ts

import { queryOptions } from '@tanstack/react-query';

interface Availability {
  // 오늘 전송 가능 여부
  isAvailable: boolean;
}

// 오늘 전송 가능 여부 조회 요청
async function requestAvailability(): Promise<Availability> {
  const response = await fetch('/api/contact');

  if (!response.ok) throw new Error(`${response.status}`);

  return response.json();
}

// 오늘 전송 가능 여부 조회 옵션
export const availabilityQuery = queryOptions({
  queryKey: ['contact', 'availability'],
  queryFn: requestAvailability,
  retry: false,
  // 페이지를 연 뒤 다시 조회 방지
  staleTime: Infinity,
});
