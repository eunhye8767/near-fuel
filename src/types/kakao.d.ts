// src/types/kakao.d.ts

declare namespace kakao.maps {
  function load(callback: () => void): void;

  class LatLng {
    constructor(latitude: number, longitude: number);
    getLat(): number;
    getLng(): number;
  }

  class Point {
    constructor(x: number, y: number);
    x: number;
    y: number;
  }

  enum CopyrightPosition {
    BOTTOMLEFT,
    BOTTOMRIGHT,
  }

  interface MapProjection {
    containerPointFromCoords(latlng: LatLng): Point;
    coordsFromContainerPoint(point: Point): LatLng;
  }

  interface MapOptions {
    center: LatLng;
    level?: number;
  }

  class Map {
    constructor(container: HTMLElement, options: MapOptions);
    setCenter(latlng: LatLng): void;
    getCenter(): LatLng;
    getLevel(): number;
    setLevel(level: number, options?: { anchor?: LatLng }): void;
    panTo(latlng: LatLng): void;
    relayout(): void;
    setCopyrightPosition(copyrightPosition: CopyrightPosition): void;
    getProjection(): MapProjection;
  }

  interface CustomOverlayOptions {
    clickable?: boolean;
    content?: HTMLElement;
    position: LatLng;
    zIndex?: number;
  }

  class CustomOverlay {
    constructor(options: CustomOverlayOptions);
    setMap(map: Map | null): void;
    setPosition(position: LatLng): void;
    setZIndex(zIndex: number): void;
  }

  type MapEventType = 'dragstart' | 'idle';

  namespace event {
    function addListener(
      target: Map,
      type: MapEventType,
      handler: () => void,
    ): void;
    function removeListener(
      target: Map,
      type: MapEventType,
      handler: () => void,
    ): void;
  }
}
