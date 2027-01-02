// src/app/api/address/route.ts

import type { NextRequest } from 'next/server';
import type { AddressResult } from '@/components/near-fuel/places';
import type { Coords } from '@/hooks/useGeolocation';
import { getErrorType, readCoords, requestKakaoLocal } from '@/lib/kakao-local';

interface KakaoResult {
  documents: {
    address: {
      // 시도
      region_1depth_name: string;
      // 시군구
      region_2depth_name: string;
      // 읍면동
      region_3depth_name: string;
    } | null;
  }[];
}

// 좌표의 시도, 시군구, 읍면동 주소
async function convertCoords({ lat, lng }: Coords): Promise<AddressResult> {
  const { documents } = await requestKakaoLocal<KakaoResult>(
    'geo/coord2address',
    { x: String(lng), y: String(lat) },
  );
  const region = documents[0]?.address;
  const names = [
    region?.region_1depth_name,
    region?.region_2depth_name,
    region?.region_3depth_name,
  ];

  return { address: names.filter(Boolean).join(' ') };
}

export async function GET(request: NextRequest) {
  const coords = readCoords(request.nextUrl.searchParams);

  if (!coords) return new Response(null, { status: 400 });

  try {
    return Response.json(await convertCoords(coords));
  } catch (error) {
    console.error(`주소 변환 실패: ${getErrorType(error)}`);

    return new Response(null, { status: 500 });
  }
}
