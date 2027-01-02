// src/constants/stations.ts

// 서버의 주유소, 충전소 목록 저장 시간, 새로고침 제한 시간 초
export const STATIONS_LIFE = 10 * 60;
// 서버의 cacheLife 값 초, revalidate는 expire보다 1분 짧은 값
export const STATIONS_CACHE_LIFE = Object.freeze({
  revalidate: STATIONS_LIFE - 60,
  expire: STATIONS_LIFE,
});
