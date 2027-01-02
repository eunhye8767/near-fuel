// src/components/map/MapOverlay.tsx

'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './Map.module.scss';

interface MapOverlayProps {
  map: kakao.maps.Map;
  // 표시 좌표
  position: { lat: number; lng: number };
  // 오버레이 표시 순서
  zIndex: number;
  children: ReactNode;
}

export default function MapOverlay({
  map,
  position: { lat, lng },
  zIndex,
  children,
}: MapOverlayProps) {
  const [{ content, overlay }] = useState(() => {
    const element = document.createElement('div');

    element.className = styles.overlay;

    return {
      content: element,
      overlay: new kakao.maps.CustomOverlay({
        content: element,
        position: new kakao.maps.LatLng(lat, lng),
        zIndex,
        clickable: false,
      }),
    };
  });

  useEffect(() => {
    overlay.setPosition(new kakao.maps.LatLng(lat, lng));
  }, [overlay, lat, lng]);

  useEffect(() => {
    overlay.setZIndex(zIndex);
  }, [overlay, zIndex]);

  useEffect(() => {
    overlay.setMap(map);

    return () => overlay.setMap(null);
  }, [overlay, map]);

  return createPortal(children, content);
}
