// src/hooks/useGeolocation.ts

import {
  useEffect,
  useEffectEvent,
  useState,
  useSyncExternalStore,
} from 'react';

export interface Coords {
  // 위도
  lat: number;
  // 경도
  lng: number;
}

interface MyLocation extends Coords {
  // 북쪽 기준 방위각
  heading?: number;
}

// loading 조회 중, success 조회 완료, denied 권한 차단, failed 조회 실패
export type LocationStatus = 'loading' | 'success' | 'denied' | 'failed';
type LocationErrorStatus = Extract<LocationStatus, 'denied' | 'failed'>;

interface LocationResult {
  status: LocationStatus;
  // 마지막으로 조회한 내 위치
  location?: MyLocation;
}

// 위치 조회 옵션, 시간 단위 ms
const OPTIONS: PositionOptions = Object.freeze({
  enableHighAccuracy: true,
  timeout: 10 * 1000,
  maximumAge: 60 * 1000,
});

const subscribe = () => () => {};

// Geolocation API 지원 여부
function isSupported() {
  return Boolean(navigator.geolocation);
}

export function useGeolocation(
  // 권한 차단, 조회 실패 결과 콜백
  onError: (status: LocationErrorStatus) => void,
) {
  const [result, setResult] = useState<LocationResult>({ status: 'loading' });
  // 다시 조회 횟수
  const [retryCount, setRetryCount] = useState(0);
  // 하이드레이션 이후 Geolocation API 지원 여부
  const isAvailable = useSyncExternalStore(subscribe, isSupported, () => true);
  const status: LocationStatus = isAvailable ? result.status : 'failed';

  const handleError = useEffectEvent((error: GeolocationPositionError) => {
    // 위치 조회 완료 이후 오류 제외
    if (result.location) return;

    const errorStatus =
      error.code === error.PERMISSION_DENIED ? 'denied' : 'failed';

    setResult({ status: errorStatus });
    onError(errorStatus);
  });

  // 위치 조회 시작, 다시 조회 시 기존 watch 해제 후 재시작
  useEffect(() => {
    if (!isSupported()) return;

    const { geolocation } = navigator;
    const handleSuccess = ({ coords }: GeolocationPosition) => {
      const { latitude, longitude, heading } = coords;

      setResult({
        status: 'success',
        location: {
          lat: latitude,
          lng: longitude,
          // 유효한 방위각
          ...(heading !== null && !Number.isNaN(heading) && { heading }),
        },
      });
    };
    const watchId = geolocation.watchPosition(
      handleSuccess,
      (error) => handleError(error),
      OPTIONS,
    );

    return () => geolocation.clearWatch(watchId);
  }, [retryCount]);

  const retry = () => setRetryCount((count) => count + 1);

  return { location: result.location, status, retry };
}
