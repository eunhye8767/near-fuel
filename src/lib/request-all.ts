// src/lib/request-all.ts

// 동시 요청 수
const REQUEST_LIMIT = 10;

// 항목별 요청을 동시 요청 수만큼 나누어 실행
export async function requestAll<T, R>(
  items: T[],
  request: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];

  for (let index = 0; index < items.length; index += REQUEST_LIMIT) {
    const group = items.slice(index, index + REQUEST_LIMIT);

    results.push(...(await Promise.all(group.map((item) => request(item)))));
  }

  return results;
}
