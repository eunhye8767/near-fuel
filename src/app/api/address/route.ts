// src/app/api/address/route.ts

import type { NextRequest } from 'next/server';
import type { AddressResult } from '@/components/near-fuel/places';
import type { Coords } from '@/hooks/useGeolocation';
import { convertCoords, getErrorType, readCoords } from '@/lib/kakao-local';

// 좌표의 시도, 시군구, 읍면동 주소
async function getRegion(coords: Coords): Promise<AddressResult> {
  const region = (await convertCoords(coords))?.address;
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
    return Response.json(await getRegion(coords));
  } catch (error) {
    console.error(`주소 변환 실패: ${getErrorType(error)}`);

    return new Response(null, { status: 500 });
  }
}
