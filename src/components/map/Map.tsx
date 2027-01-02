// src/components/map/Map.tsx

'use client';

import Script from 'next/script';
import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type Ref,
  type UIEvent,
} from 'react';
import MapMarker, {
  type MapMarkerItem,
} from '@/components/map-marker/MapMarker';
import MyLocation from '@/components/my-location/MyLocation';
import { BREAKPOINT } from '@/constants/breakpoint';
import MapOverlay from './MapOverlay';
import styles from './Map.module.scss';

interface Coords {
  // 위도
  lat: number;
  // 경도
  lng: number;
}

export type MapItem = MapMarkerItem & Coords & { id: string };

export interface MapLevel {
  // 확대 레벨
  level: number;
  // 1024 이상 확대 레벨, 기본값 level
  pcLevel?: number;
}

export interface MapHandle {
  // 확대 레벨 변경 후 기준 위치를 보이는 영역 가운데로 이동
  moveToCenter: (nextLevel?: MapLevel) => void;
  // 호출 시점의 보이는 영역 가운데 좌표 반환
  getCenter: () => Coords | undefined;
}

interface MapProps extends Partial<MapLevel> {
  // 기준 위치
  center: Coords;
  // 주유소, 충전소 마커 목록
  markers: MapItem[];
  // 선택한 마커 id
  selectedId?: string;
  onSelect: (id: string) => void;
  // 내 위치, heading은 북쪽 기준 방위각
  myLocation?: Coords & { heading?: number };
  // 바텀 시트 높이 px
  panelHeight?: number;
  // 바텀 시트 드래그 여부
  panelDragging?: boolean;
  // 왼쪽 패널 너비 px
  panelWidth?: number;
  // 사용자가 기준 위치에서 지도를 옮긴 상태 여부
  moved?: boolean;
  // 지도 위에 겹쳐 표시하는 요소 목록 반환
  getCovers?: () => (HTMLElement | null)[];
  // 사용자 드래그 이동 후 보이는 영역 가운데 좌표 전달
  onMove?: (center: Coords) => void;
  onError?: () => void;
  ref?: Ref<MapHandle>;
}

interface Area {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const SDK_URL = 'https://dapi.kakao.com/v2/maps/sdk.js';
// 왼쪽 패널 배치 기준
const LEFT_PANEL_QUERY = `(min-width: ${BREAKPOINT.tablet}px)`;
// pcLevel 적용 기준
const PC_LEVEL_QUERY = `(min-width: ${BREAKPOINT.pc}px)`;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
// ListPanel 높이 전환 시간 ms
const PANEL_TRANSITION = 300;
// 마커 좌표에서 말풍선 위쪽까지 높이 px
const MARKER_TOP = 58;
// 마커 좌표에서 원 아래쪽까지 높이 px
const MARKER_BOTTOM = 14;
// 지도 위 요소와 말풍선 사이 간격 px
const COVER_GAP = 8;

// 배치, 확대 레벨 기준 화면 변경 구독
function subscribeScreen(onChange: () => void) {
  const queries = [LEFT_PANEL_QUERY, PC_LEVEL_QUERY].map((query) =>
    window.matchMedia(query),
  );

  queries.forEach((query) => query.addEventListener('change', onChange));

  return () =>
    queries.forEach((query) => query.removeEventListener('change', onChange));
}

function toLatLng({ lat, lng }: Coords) {
  return new kakao.maps.LatLng(lat, lng);
}

function toCoords(latLng: kakao.maps.LatLng): Coords {
  return { lat: latLng.getLat(), lng: latLng.getLng() };
}

// 동작 줄이기 미설정 여부
function isSmoothMove() {
  return !window.matchMedia(REDUCED_MOTION).matches;
}

// 지도 위 요소와 마커 영역의 겹침 여부
function isCovered(marker: DOMRect, cover: DOMRect) {
  return (
    marker.left < cover.right &&
    marker.right > cover.left &&
    marker.top < cover.bottom &&
    marker.bottom > cover.top
  );
}

// 지도 내용을 화면에서 지정한 px만큼 이동
function moveBy(
  map: kakao.maps.Map,
  canvas: HTMLElement,
  dx: number,
  dy: number,
  smooth: boolean,
) {
  const target = map
    .getProjection()
    .coordsFromContainerPoint(
      new kakao.maps.Point(
        canvas.clientWidth / 2 - dx,
        canvas.clientHeight / 2 - dy,
      ),
    );

  if (smooth) map.panTo(target);
  else map.setCenter(target);
}

export default function Map({
  center,
  level = 5,
  pcLevel,
  markers,
  selectedId,
  onSelect,
  myLocation,
  panelHeight = 0,
  panelDragging = false,
  panelWidth = 0,
  moved = false,
  getCovers,
  onMove,
  onError,
  ref,
}: MapProps) {
  const { lat, lng } = center;
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef(new globalThis.Map<string, HTMLDivElement>());
  // kakao.maps.load 실행 여부
  const isLoadRequestedRef = useRef(false);
  // 마지막으로 보이는 영역 가운데에 맞춘 기준 위치
  const appliedCenterRef = useRef<Coords | null>(null);
  const previousIdRef = useRef(selectedId);
  const previousWidthRef = useRef(panelWidth);
  // dragstart 이후 idle 대기 여부
  const isDraggedRef = useRef(false);
  // 마커를 누른 뒤 지도 드래그 여부
  const isMarkerDraggedRef = useRef(false);
  // 사용자 지도 이동 여부
  const isUserMovedRef = useRef(false);
  // 바텀 시트 높이 반영 여부
  const isPanelAppliedRef = useRef(false);
  // 768, 1024 기준 화면 변경 후 가운데 재정렬 진행 여부
  const isScreenChangedRef = useRef(false);
  // requestAnimationFrame id
  const focusFrameRef = useRef(0);
  const [map, setMap] = useState<kakao.maps.Map | null>(null);
  // SDK 불러오기 완료 여부
  const [isSdkLoaded, setIsSdkLoaded] = useState(false);
  const [panel, setPanel] = useState({
    height: panelHeight,
    dragging: panelDragging,
  });
  // 바텀 시트 높이 변경 종료 여부
  const [isPanelSettled, setIsPanelSettled] = useState(true);
  // 왼쪽 패널 배치 여부
  const isLeftPanel = useSyncExternalStore(
    subscribeScreen,
    () => window.matchMedia(LEFT_PANEL_QUERY).matches,
    () => false,
  );
  // pcLevel 적용 여부
  const isPcLevel = useSyncExternalStore(
    subscribeScreen,
    () => window.matchMedia(PC_LEVEL_QUERY).matches,
    () => false,
  );
  const previousScreenRef = useRef({ isLeftPanel, isPcLevel });
  // 화면 너비별 확대 레벨
  const getScreenLevel = (value: MapLevel) =>
    isPcLevel ? (value.pcLevel ?? value.level) : value.level;
  const screenLevel = getScreenLevel({ level, pcLevel });
  // .canvas 아래 값
  const canvasBottom = isPanelSettled && !panelDragging ? panelHeight : 0;

  // 바텀 시트 높이 변경 시 .canvas 전체 높이 표시
  if (panel.height !== panelHeight || panel.dragging !== panelDragging) {
    setPanel({ height: panelHeight, dragging: panelDragging });
    setIsPanelSettled(false);
  }

  // 패널에 가려진 부분을 뺀 영역, .map 좌상단 기준 px
  const getVisibleArea = (): Area => {
    const width = rootRef.current?.clientWidth ?? 0;
    const height = rootRef.current?.clientHeight ?? 0;

    return {
      left: isLeftPanel ? Math.min(panelWidth, width) : 0,
      top: 0,
      right: width,
      bottom: isLeftPanel ? height : Math.max(height - panelHeight, 0),
    };
  };

  // 보이는 영역 가운데 좌표
  const getVisibleCenter = (target: kakao.maps.Map) => {
    const area = getVisibleArea();

    return target
      .getProjection()
      .coordsFromContainerPoint(
        new kakao.maps.Point(
          (area.left + area.right) / 2,
          (area.top + area.bottom) / 2,
        ),
      );
  };

  // 화면에 출력된 지도 위 요소의 영역 목록
  const getCoverRects = () =>
    (getCovers?.() ?? []).flatMap((cover) => {
      const rect = cover?.getBoundingClientRect();

      return rect && rect.width > 0 && rect.height > 0 ? [rect] : [];
    });

  // 이동할 마커 좌표의 세로 위치, .map 위쪽 기준 px
  const getMarkerY = () => {
    const area = getVisibleArea();
    const x = (area.left + area.right) / 2;
    const y = (area.top + area.bottom) / 2;
    const origin = rootRef.current?.getBoundingClientRect();

    if (!origin) return y;

    // 보이는 영역 가로 가운데의 위쪽을 가리는 요소의 아래쪽 값 목록
    const bottoms = getCoverRects()
      .filter(
        (rect) =>
          rect.left - origin.left <= x &&
          rect.right - origin.left >= x &&
          rect.bottom - origin.top < y,
      )
      .map((rect) => rect.bottom - origin.top);

    if (bottoms.length === 0) return y;

    return Math.min(
      Math.max(y, Math.max(...bottoms) + COVER_GAP + MARKER_TOP),
      area.bottom - MARKER_BOTTOM,
    );
  };

  // 좌표를 보이는 영역 가로 가운데로 이동
  const moveToCoords = (
    target: kakao.maps.Map,
    coords: Coords,
    smooth: boolean,
    // .map 위쪽 기준 세로 위치 px, 기본값 보이는 영역 세로 가운데
    y?: number,
  ) => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const area = getVisibleArea();
    const point = target
      .getProjection()
      .containerPointFromCoords(toLatLng(coords));

    isDraggedRef.current = false;
    moveBy(
      target,
      canvas,
      (area.left + area.right) / 2 - point.x,
      (y ?? (area.top + area.bottom) / 2) - point.y,
      smooth,
    );
  };

  // 기준 위치를 보이는 영역 가운데로 이동
  const moveToVisibleCenter = (
    target: kakao.maps.Map,
    coords: Coords,
    smooth: boolean,
  ) => {
    appliedCenterRef.current = coords;
    moveToCoords(target, coords, smooth);
  };

  // 기준 위치 적용 후 선택한 마커를 보이는 위치로 이동
  const moveToInitialPosition = (target: kakao.maps.Map) => {
    const marker = markers.find((item) => item.id === selectedId);

    moveToVisibleCenter(target, center, false);

    if (marker) moveToCoords(target, marker, false, getMarkerY());
  };

  // 마커 전체가 지도 위 요소에 가려지지 않고 보이는 영역 안에 있는지 여부
  const isMarkerVisible = (id: string) => {
    const root = rootRef.current;
    const element = markerRefs.current.get(id);

    if (!root || !element) return false;

    const area = getVisibleArea();
    const origin = root.getBoundingClientRect();
    const rect = element.getBoundingClientRect();
    const isInArea =
      rect.width > 0 &&
      rect.left - origin.left >= area.left &&
      rect.right - origin.left <= area.right &&
      rect.top - origin.top >= area.top &&
      rect.bottom - origin.top <= area.bottom;

    return isInArea && !getCoverRects().some((cover) => isCovered(rect, cover));
  };

  // 가려졌거나 영역 밖인 마커를 보이는 위치로 이동
  const revealMarker = (id: string) => {
    const marker = markers.find((item) => item.id === id);

    if (!map || !marker || isMarkerVisible(id)) return;

    moveToCoords(map, marker, isSmoothMove(), getMarkerY());
  };

  useImperativeHandle(ref, () => ({
    moveToCenter: (nextLevel) => {
      if (!map) return;

      const currentLevel = map.getLevel();
      const targetLevel = nextLevel ? getScreenLevel(nextLevel) : currentLevel;
      const isLevelChanged = targetLevel !== currentLevel;

      if (isLevelChanged) {
        isDraggedRef.current = false;
        map.setLevel(targetLevel);
      }

      // 확대 레벨 변경 시 애니메이션 없이 이동
      moveToVisibleCenter(map, center, !isLevelChanged && isSmoothMove());
    },
    getCenter: () => (map ? toCoords(getVisibleCenter(map)) : undefined),
  }));

  // SDK 불러오기 결과 처리
  const handleReady = () => {
    if (typeof kakao === 'undefined') {
      onError?.();
      return;
    }

    if (isLoadRequestedRef.current) return;

    isLoadRequestedRef.current = true;
    kakao.maps.load(() => setIsSdkLoaded(true));
  };

  // 최신 기준 위치, 확대 레벨, 패널 크기 기준 지도 생성
  const createMap = useEffectEvent((canvas: HTMLDivElement) => {
    const created = new kakao.maps.Map(canvas, {
      center: toLatLng(center),
      level: screenLevel,
    });

    isPanelAppliedRef.current = panelHeight > 0;
    moveToInitialPosition(created);
    setMap(created);

    return created;
  });

  // 사용자 드래그 이동 후 보이는 영역 가운데 좌표 전달
  const handleIdle = useEffectEvent(() => {
    if (!map || !isDraggedRef.current) return;

    isDraggedRef.current = false;
    onMove?.(toCoords(getVisibleCenter(map)));
  });

  // 기준 위치 값 변경 시 이동
  const applyCenter = useEffectEvent(() => {
    const applied = appliedCenterRef.current;

    if (!map || (applied?.lat === lat && applied.lng === lng)) return;

    moveToVisibleCenter(map, center, isSmoothMove());
  });

  // 처음 받은 바텀 시트 높이 기준 가운데 재정렬
  const applyFirstPanel = useEffectEvent(() => {
    if (!map || isPanelAppliedRef.current || panelHeight === 0) return;

    isPanelAppliedRef.current = true;

    if (!isUserMovedRef.current) moveToInitialPosition(map);
  });

  // 왼쪽 패널을 펼칠 때 패널에 가려진 기준 위치 이동
  const revealCenter = useEffectEvent(() => {
    const isOpened = panelWidth > previousWidthRef.current;

    previousWidthRef.current = panelWidth;

    if (!map || !isOpened || moved || isDraggedRef.current) return;

    const { x, y } = map
      .getProjection()
      .containerPointFromCoords(toLatLng(center));
    const { left, top, bottom } = getVisibleArea();
    const isHidden = x >= 0 && x < left && y >= top && y <= bottom;

    if (isHidden) moveToVisibleCenter(map, center, isSmoothMove());
  });

  // 선택 변경 시 마커 위치로 이동
  const revealSelected = useEffectEvent(() => {
    if (previousIdRef.current === selectedId) return;

    previousIdRef.current = selectedId;

    if (selectedId !== undefined) revealMarker(selectedId);
  });

  // 보이는 영역 가운데 기준 확대 레벨 변경
  const applyLevel = useEffectEvent(() => {
    if (!map || map.getLevel() === screenLevel) return;

    isDraggedRef.current = false;
    map.setLevel(screenLevel, { anchor: getVisibleCenter(map) });
  });

  // 768, 1024 기준 화면 변경 확인
  const detectScreenChange = useEffectEvent(() => {
    const previous = previousScreenRef.current;

    if (
      previous.isLeftPanel === isLeftPanel &&
      previous.isPcLevel === isPcLevel
    ) {
      return;
    }

    previousScreenRef.current = { isLeftPanel, isPcLevel };
    isScreenChangedRef.current = map !== null;
  });

  // 768, 1024 기준 화면 변경 시 가운데 재정렬
  const applyScreen = useEffectEvent(() => {
    if (!map || !isScreenChangedRef.current) return;

    // 바텀 시트 드래그 시 재정렬 종료
    if (!isLeftPanel && panelDragging) {
      isScreenChangedRef.current = false;
      return;
    }

    moveToInitialPosition(map);
  });

  // 지도 생성, .canvas 크기 변경 시 relayout, 언마운트 시 지도 내용 삭제
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!isSdkLoaded || !canvas) return;

    let created: kakao.maps.Map | null = null;
    // 지도 생성 예약 requestAnimationFrame id
    let createFrame = 0;
    // relayout 기준 .canvas 크기
    let size = { width: 0, height: 0 };

    const observer = new ResizeObserver(() => {
      if (!created) {
        if (createFrame !== 0) return;

        createFrame = requestAnimationFrame(() => {
          created = createMap(canvas);
          size = { width: canvas.clientWidth, height: canvas.clientHeight };
        });
        return;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const deltaX = width - size.width;

      if (deltaX === 0 && height === size.height) return;

      size = { width, height };
      created.relayout();

      // 너비 변경 시 가로 가운데 좌표 유지
      if (deltaX !== 0) moveBy(created, canvas, deltaX / 2, 0, false);

      applyScreen();
    });

    observer.observe(canvas);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(createFrame);
      canvas.replaceChildren();
    };
  }, [isSdkLoaded]);

  // 언마운트 시 requestAnimationFrame 취소
  useEffect(() => () => cancelAnimationFrame(focusFrameRef.current), []);

  useEffect(() => {
    if (!map) return;

    const handleDragStart = () => {
      isDraggedRef.current = true;
      isMarkerDraggedRef.current = true;
      isUserMovedRef.current = true;
      isScreenChangedRef.current = false;
    };
    const handleIdleEvent = () => handleIdle();

    kakao.maps.event.addListener(map, 'dragstart', handleDragStart);
    kakao.maps.event.addListener(map, 'idle', handleIdleEvent);

    return () => {
      kakao.maps.event.removeListener(map, 'dragstart', handleDragStart);
      kakao.maps.event.removeListener(map, 'idle', handleIdleEvent);
    };
  }, [map]);

  useEffect(() => {
    map?.setCopyrightPosition(
      isLeftPanel
        ? kakao.maps.CopyrightPosition.BOTTOMRIGHT
        : kakao.maps.CopyrightPosition.BOTTOMLEFT,
    );
  }, [map, isLeftPanel]);

  useEffect(() => {
    applyLevel();
  }, [map, screenLevel, isPcLevel]);

  // .canvas 크기, 바텀 시트 높이 반영 종료까지 가운데 재정렬
  useEffect(() => {
    detectScreenChange();
    applyScreen();

    const timer = window.setTimeout(() => {
      isScreenChangedRef.current = false;
    }, PANEL_TRANSITION);

    return () => window.clearTimeout(timer);
  }, [map, isLeftPanel, isPcLevel, panelHeight]);

  useEffect(() => {
    applyCenter();
  }, [map, lat, lng]);

  useEffect(() => {
    applyFirstPanel();
  }, [map, panelHeight]);

  useEffect(() => {
    revealCenter();
  }, [panelWidth]);

  useEffect(() => {
    revealSelected();
  }, [map, selectedId]);

  // 마지막 변경 후 바텀 시트 높이에 .canvas 맞춤
  useEffect(() => {
    if (isPanelSettled || panelDragging) return;

    const timer = window.setTimeout(
      () => setIsPanelSettled(true),
      PANEL_TRANSITION,
    );

    return () => window.clearTimeout(timer);
  }, [isPanelSettled, panelDragging, panelHeight]);

  // 포커스 이동에 따른 브라우저 스크롤 복원
  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    event.currentTarget.scrollTop = 0;
    event.currentTarget.scrollLeft = 0;
  };

  // 키보드 포커스 시 마커 위치로 이동
  const handleMarkerFocus = (event: FocusEvent<HTMLDivElement>, id: string) => {
    if (!event.target.matches(':focus-visible')) return;

    cancelAnimationFrame(focusFrameRef.current);
    // 브라우저 기본 스크롤 복원 이후 실행
    focusFrameRef.current = requestAnimationFrame(() => revealMarker(id));
  };

  // 마커 클릭 방지 초기화
  const handleMarkerPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.isPrimary) isMarkerDraggedRef.current = false;
  };

  // 드래그 후 마커 클릭 방지, detail 0인 키보드 클릭 제외
  const handleMarkerClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isMarkerDraggedRef.current && event.detail !== 0) {
      event.stopPropagation();
    }
  };

  // 남쪽 마커가 위에 오는 순서
  const zIndexes = new globalThis.Map(
    [...markers]
      .sort((a, b) => b.lat - a.lat)
      .map((marker, index) => [marker.id, index + 1]),
  );

  return (
    <div
      ref={rootRef}
      className={styles.map}
      style={
        {
          ...(canvasBottom > 0 && {
            '--map-panel-height': `${canvasBottom}px`,
          }),
        } as CSSProperties
      }
      onScroll={handleScroll}
    >
      <Script
        src={`${SDK_URL}?appkey=${process.env.NEXT_PUBLIC_KAKAO_MAP_KEY}&autoload=false`}
        strategy="afterInteractive"
        onLoad={handleReady}
        onReady={handleReady}
        onError={onError}
      />
      <div ref={canvasRef} className={styles.canvas} onScroll={handleScroll} />
      {map && myLocation && (
        <MapOverlay map={map} position={myLocation} zIndex={0}>
          <div className={styles.location}>
            <MyLocation heading={myLocation.heading} />
          </div>
        </MapOverlay>
      )}
      {map &&
        markers.map(({ id, lat: markerLat, lng: markerLng, ...marker }) => (
          <MapOverlay
            key={id}
            map={map}
            position={{ lat: markerLat, lng: markerLng }}
            zIndex={
              id === selectedId ? markers.length + 1 : (zIndexes.get(id) ?? 0)
            }
          >
            <div
              ref={(element) => {
                if (element) markerRefs.current.set(id, element);

                return () => {
                  markerRefs.current.delete(id);
                };
              }}
              className={styles.marker}
              onFocus={(event) => handleMarkerFocus(event, id)}
              onPointerDown={handleMarkerPointerDown}
              onClickCapture={handleMarkerClick}
            >
              <MapMarker
                {...marker}
                selected={id === selectedId}
                onSelect={() => onSelect(id)}
              />
            </div>
          </MapOverlay>
        ))}
    </div>
  );
}
