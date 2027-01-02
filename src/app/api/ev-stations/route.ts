// src/app/api/ev-stations/route.ts

import type { NextRequest } from 'next/server';
import { roundCoords } from '@/lib/coords';
import { getEvStations } from '@/lib/ev-charger';
import { readCoords } from '@/lib/kakao-local';

export async function GET(request: NextRequest) {
  const coords = readCoords(request.nextUrl.searchParams);

  if (!coords) return new Response(null, { status: 400 });

  try {
    return Response.json(await getEvStations(roundCoords(coords)));
  } catch {
    // 오류 종류는 getEvStations에서 출력
    return new Response(null, { status: 500 });
  }
}
