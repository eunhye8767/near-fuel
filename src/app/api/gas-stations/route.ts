// src/app/api/gas-stations/route.ts

import type { NextRequest } from 'next/server';
import type { Station, StationsResult } from '@/components/near-fuel/stations';
import type { Coords } from '@/hooks/useGeolocation';
import { roundCoords } from '@/lib/coords';
import {
  convertCoords,
  getErrorType,
  readCoords,
  type CoordsDocument,
} from '@/lib/kakao-local';
import { getGasStations } from '@/lib/opinet';
import { requestAll } from '@/lib/request-all';

// 지번 주소의 시도 이름을 적용한 도로명 주소, 없으면 지번 주소
function getAddress(result?: CoordsDocument) {
  const roadAddress = result?.road_address?.address_name;
  const region = result?.address?.region_1depth_name;

  if (!roadAddress) return result?.address?.address_name;

  // 첫 단어인 시도 이름만 변경
  return region ? roadAddress.replace(/^\S+/, region) : roadAddress;
}

// 주유소에 주소 추가
async function addAddress(station: Station): Promise<Station> {
  try {
    const address = getAddress(await convertCoords(station));

    return address ? { ...station, address } : station;
  } catch (error) {
    console.error(`주유소 주소 변환 실패: ${getErrorType(error)}`);

    return station;
  }
}

// 주유소 목록 조회, 주소 추가
async function getResult(coords: Coords): Promise<StationsResult> {
  const { fetchedAt, stations } = await getGasStations(roundCoords(coords));

  return { fetchedAt, stations: await requestAll(stations, addAddress) };
}

export async function GET(request: NextRequest) {
  const coords = readCoords(request.nextUrl.searchParams);

  if (!coords) return new Response(null, { status: 400 });

  try {
    return Response.json(await getResult(coords));
  } catch {
    // 오류 종류는 getGasStations에서 출력
    return new Response(null, { status: 500 });
  }
}
