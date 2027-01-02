# NearFuel

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2GasRadius, V2GasBrand, V2GasEmpty, V2GasLoading, V2GasNoLocPopup, V2GasNoLocation, V2SrchMoved, V2SrchAfter, V2Ev, V2EvSelect, V2EvEmpty, V2Pc
- 파일: src/components/near-fuel/NearFuel.tsx, NearFuel.module.scss, NearFuel.stories.tsx, stations.ts, places.ts, query.ts, src/hooks/useGeolocation.ts, src/hooks/useRefreshLock.ts
- 서버 요청 파일: src/app/api/gas-stations/route.ts, src/app/api/ev-stations/route.ts, src/app/api/places/route.ts, src/app/api/address/route.ts, src/lib/opinet.ts, src/lib/ev-charger.ts, src/lib/katec.ts, src/lib/kakao-local.ts, src/lib/request-all.ts, src/lib/distance.ts, src/lib/coords.ts, src/lib/sort-stations.ts
- 페이지: src/app/(projects)/near-fuel/page.tsx, 서버 컴포넌트, metadata 선언, NearFuel 출력
- 데이터: src/data/mock-stations.json, src/data/mock-ev-stations.json, src/constants/brand.ts, src/constants/ev-type.ts, src/constants/list-panel.ts, src/constants/stations.ts
- 사용 컴포넌트: ListPanel, PageTitle, Empty, Map, CapsuleButton, Alert, Search
- layer: 화면 스타일이므로 layer 밖에 작성
- 범위: 내 위치 조회, 기준 위치별 목록 조회, 오피넷 휘발유 가격 조회, 한국환경공단 충전소 정보 조회, 주유소 주소 표시, 목록 조회 실패 화면, 새로고침 실패 안내 팝업, 처음 로딩, 새로고침, 새로고침 제한과 남은 시간 표시, 1시간 단위 자동 갱신, 조회 시각 표시, 주유소, 전기 탭 전환, 반경과 필터에 따른 목록과 마커 변경, 빈 화면, 반경별 지도 확대 레벨, 마커와 카드 선택 연동, 바텀 시트 높이와 지도 연동, 현재 위치로 이동, 위치 권한 안내 팝업, 위치 없음 화면, 길찾기 출발지, 주소 검색, 기준 위치의 주소 변환, 검색한 위치로 기준 위치 변경, 이 위치에서 다시 찾기, 내 위치 기준 거리
- 범위 제외: 유종 선택, 기기 방향 센서, 지도 불러오기 실패 화면

## 구조
```
main.nearfuel
├ h1.sr-only
├ ListPanel
├ div.map-area
│ ├ Map
│ └ div.address
│   └ CapsuleButton variant address 또는 refresh
├ Alert 위치 권한 안내
├ Alert 새로고침 실패 안내
└ Search
```
- ListPanel title: PageTitle, area는 상태의 area, target은 선택한 탭
- ListPanel 위치: main 바로 아래, useSheetDrag가 부모 요소 높이를 기준으로 사용

## 데이터
| 이름 | 위치 | 내용 |
| --- | --- | --- |
| BRANDS | src/constants/brand.ts | 상표 목록, FilterChipItem[], 시안 칩 순서 |
| EV_TYPES | src/constants/ev-type.ts | 충전 타입 목록, FilterChipItem[], 시안 칩 순서 |
| mock-stations.json | src/data | Mock 주유소 7개, 가격 오름차순, 스토리에서만 사용 |
| mock-ev-stations.json | src/data | Mock 충전소 7개, 거리 오름차순, 스토리에서만 사용 |
| LIST_PANEL_WIDTH | src/constants/list-panel.ts | 목록 패널 너비 420, 패널이 펼침 상태일 때 Map의 panelWidth에 전달 |
| STATIONS_LIFE | src/constants/stations.ts | 10분, 초 단위, 서버의 주유소, 충전소 목록 저장 시간, 주유소와 전기 탭의 새로고침 제한 시간, 남은 시간 원의 전체 시간에 공통 사용 |
| STATIONS_CACHE_LIFE | src/constants/stations.ts | 서버의 cacheLife 값, 오피넷과 한국환경공단 결과 저장에 공통 사용 |
| stationsQuery | stations.ts | target과 기준 위치를 받아 목록 조회 옵션 반환, queryOptions 사용 |
| sortStations | src/lib/sort-stations.ts | 주유소, 충전소별 정렬, 서버의 주유소, 충전소 목록과 스토리의 Mock 목록, 내 위치 기준 거리의 정렬에 공통 사용 |
| roundCoords | src/lib/coords.ts | 위도와 경도를 소수점 셋째 자리로 반올림, 서버와 화면에서 공통 사용 |
| requestJson | query.ts | 서버 요청, 목록 조회와 위치 검색, 주소 변환에 공통 사용 |
| placesQuery | places.ts | 검색어와 검색 시점의 내 위치를 받아 위치 검색 옵션 반환, infiniteQueryOptions 사용 |
| addressQuery | places.ts | 기준 위치를 받아 주소 변환 옵션 반환, queryOptions 사용 |
| getDistance | src/lib/distance.ts | 두 좌표 사이 직선 거리 km, 서버와 NearFuel에서 공통 사용 |
| moveCoords | src/lib/distance.ts | 지정한 거리와 방향만큼 떨어진 좌표, 시군구 코드 조회에 사용 |
| requestAll | src/lib/request-all.ts | 항목별 요청을 10개씩 나누어 동시에 실행, 주유소 주소 변환과 시군구 코드 조회에 공통 사용 |
| TARGETS | NearFuel.tsx | 주유소, 충전소별 문구, 필터, 기본 마커 아이콘 |

- 공통 항목: id, name, value, filterValues, distance, address, lat, lng, 주유소와 충전소를 같은 함수로 처리
- address: 선택 값, 주유소의 주소 변환 결과가 없으면 미전달
- 주유소: GET /api/gas-stations 응답의 stations 사용
- 충전소: GET /api/ev-stations 응답의 stations 사용
- Mock 충전소 JSON 항목: id, name, types, power, distance, address, lat, lng
- types: EV_TYPES의 value 배열
- power: 최대 출력 kW
- 목록과 마커: 표시 조건과 정렬을 적용한 같은 결과에서 생성, 같은 id 사용
- 주유소 마커 아이콘: filterValues의 상표와 value가 같은 BRANDS 항목의 icon 또는 logo, filterValues가 비어 있으면 icon gas-station-line
- 충전소 마커 아이콘: filterValues가 1개이면 value가 같은 EV_TYPES 항목의 icon, 없거나 2개 이상이면 ev-multi-line, 필터를 선택해도 유지
- 길찾기 href: 내 위치가 있으면 https://map.kakao.com/link/from/내 위치,{lat},{lng}/to/{이름},{lat},{lng}, 없으면 https://map.kakao.com/link/to/{이름},{lat},{lng}
- 길찾기 href의 이름: encodeURIComponent 적용, https://apis.map.kakao.com/web/guide/#routeurl

고정 값
| 대상 | 값 |
| --- | --- |
| 기준 위치가 없을 때 지도 center | 서울시청, lat 37.5665, lng 126.978 |
| 길찾기 출발지 이름 | 내 위치 |
| 주소 버튼 글자 | 기준 위치별 화면, 주소 버튼 표 기준 |
| 다시 찾기 버튼 글자 | 이 위치에서 다시 찾기 |

## 조회
내 위치, useGeolocation
| 항목 | 값 |
| --- | --- |
| 조회 | watchPosition, 언마운트 시 clearWatch 실행 |
| enableHighAccuracy | true |
| timeout | 10초 |
| maximumAge | 1분 |
| 인자 | onError, 권한 차단이나 조회 실패 결과를 받을 때마다 status 값을 전달해 실행 |
| 반환 | location 내 위치, status 위치 조회 상태, retry 다시 조회 함수 |

| status | 조건 |
| --- | --- |
| loading | 첫 결과를 받기 전, 서버 렌더링과 첫 화면 |
| success | 위치 조회 완료 |
| denied | 오류 코드 PERMISSION_DENIED |
| failed | 그 외 오류 코드, Geolocation API 미지원 |
- heading: coords.heading이 유효한 숫자일 때만 location에 포함
- 위치를 조회한 뒤 발생한 오류: 마지막 내 위치와 상태 유지, onError 실행 없음
- 조회 실패 뒤 위치를 받으면 success로 변경
- 다시 조회: 기존 watch 해제 후 새로 시작, 결과를 받을 때까지 이전 상태 유지
- 근거: https://www.w3.org/TR/geolocation/, https://developer.mozilla.org/docs/Web/API/Geolocation/watchPosition

목록, stationsQuery
- 위치: stations.ts, NearFuel에서 useQuery로 사용
- queryKey: ['near-fuel', 'stations', target, { lat, lng }], 탭과 기준 위치별로 조회 결과 구분
- queryKey와 조회의 lat, lng: 기준 위치를 소수점 셋째 자리로 반올림, 약 100m 안의 위치 차이로 다시 조회하지 않는 값
- 기준 위치가 없을 때: queryFn에 skipToken을 전달해 조회 실행 없음, https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries
- 결과: fetchedAt, stations
- fetchedAt: ISO 문자열, 주유소는 오피넷 응답을 받은 시각, 충전소는 사용한 시군구의 조회 시각 중 가장 이른 값, NearFuel에서 Date로 변환해 ListPanel에 전달
- stations: 공통 항목으로 변환하고 정렬한 전체 목록
- 조회: requestStations에서 주유소는 GET /api/gas-stations, 충전소는 GET /api/ev-stations 요청, queryFn의 signal을 전달해 탭이나 기준 위치를 변경하면 진행 중인 요청 취소

| 옵션 | 값 |
| --- | --- |
| staleTime | 1시간 |
| gcTime | 브라우저 1시간, 서버 Infinity |
| refetchInterval | 1시간 |
| retry | 1 |
- 1시간: query.ts의 상수 HOUR 하나로 작성, 위치 검색과 주소 변환에도 사용
- gcTime: query.ts의 getGcTime, 위치 검색과 주소 변환에도 사용
- retry: query.ts의 상수 RETRY, 위치 검색과 주소 변환에도 사용
- gcTime 서버 값: 렌더링마다 1시간 타이머가 생겨 메모리를 점유하지 않는 값, https://tanstack.com/query/latest/docs/framework/react/guides/ssr
- 그 외 옵션: 기본값, 화면이 보이지 않는 동안 자동 갱신 중지, 다시 볼 때 조회한 지 1시간이 지났으면 갱신

위치 검색, placesQuery
- 위치: places.ts, NearFuel에서 useInfiniteQuery로 사용
- queryKey: ['near-fuel', 'places', 검색어, { lat, lng }], lat과 lng는 검색 시점의 내 위치를 roundCoords로 반올림한 값, 내 위치가 없으면 undefined
- 검색 전: queryFn에 skipToken을 전달해 조회 실행 없음
- 다음 페이지: 마지막 페이지의 hasMore가 true이면 page에 1을 더해 요청
- 결과: 모든 페이지의 places를 목록 하나로 변환, 같은 id는 먼저 나온 항목만 사용

주소 변환, addressQuery
- 위치: places.ts, NearFuel에서 useQuery로 사용
- queryKey: ['near-fuel', 'address', { lat, lng }], lat과 lng는 기준 위치를 roundCoords로 반올림한 값
- 기준 위치가 없을 때: queryFn에 skipToken을 전달해 조회 실행 없음
- 결과: address, 변환할 주소가 없으면 빈 글자

위치 검색, 주소 변환 옵션
| 옵션 | 값 |
| --- | --- |
| staleTime | 1시간 |
| gcTime | 목록 조회와 같은 값 |
| retry | 1 |

## 서버 요청
카카오 로컬 API, src/lib/kakao-local.ts
| 항목 | 값 |
| --- | --- |
| 사용 범위 | 서버 전용, server-only import |
| 인증 | Authorization 헤더, KakaoAK와 KAKAO_REST_KEY |
| 제한 시간 | 5초 |
| 캐시 | no-store, 카카오 응답 저장 없음 |
| 입력값 오류 | 400 |
| 카카오 요청 실패, KAKAO_REST_KEY 없음 | 500, console.error에 오류 종류만 출력 |
- lat, lng: 위도 -90에서 90, 경도 -180에서 180 사이의 숫자
- convertCoords: 좌표의 도로명, 지번 주소 반환, GET /api/address와 GET /api/gas-stations에서 공통 사용
- requestKakaoLocal: 위치 검색, 주소 변환, 오피넷 빈 배열 확인, 시군구 코드 조회에서 공통 사용
- readCoords, ApiError, getErrorType: 주유소, 충전소 목록 조회와 오피넷, 한국환경공단 요청에서도 사용
- parseCoords: 글자로 된 위도, 경도를 좌표로 변환, 범위를 벗어나거나 숫자가 아니면 null, readCoords와 충전기 좌표 확인에서 공통 사용
- 근거: https://developers.kakao.com/docs/latest/ko/local/dev-guide

GET /api/gas-stations
- 파라미터: lat, lng 필수, roundCoords로 반올림한 뒤 조회
- 반환: fetchedAt, stations
- 입력값 오류: 400
- 오피넷 요청 실패, OPINET_API_KEY 없음: 500, console.error에 오류 종류만 출력
- 주소: 주유소 좌표를 convertCoords로 변환, 도로명 주소, 없으면 지번 주소
- 도로명 주소의 시도 이름: 첫 단어를 지번 주소의 address.region_1depth_name으로 변경, 예: 충청북도 청주시는 충북 청주시
- 지번 주소의 시도 이름이 없으면 도로명 주소 그대로 사용
- 주소 변환 동시 요청: 최대 10개, requestAll 사용
- 주소 변환 실패, 결과 없음: 해당 주유소의 address만 미전달, 실패한 요청은 console.error에 오류 종류만 출력

오피넷 요청, src/lib/opinet.ts
| 항목 | 값 |
| --- | --- |
| 요청 주소 | https://www.opinet.co.kr/api/aroundAll.do |
| code | OPINET_API_KEY |
| out | json |
| x, y | 조회 좌표를 KATEC로 변환한 값 |
| radius | 3000 |
| prodcd | B027, 휘발유 |
| sort | 1, 가격순 |
| 사용 범위 | 서버 전용, server-only import |
| 제한 시간 | 5초 |
| 호출 제한 | 하루 300회 |
- code: 공식 문서의 이름은 certkey, 발급받은 키는 code로 보낼 때만 목록 반환
- RESULT.OIL이 배열이 아닌 응답: 요청 실패로 처리
- 잘못된 키의 응답: 빈 배열, 주유소가 없는 위치의 응답과 구분되지 않음
- 빈 배열: 카카오 카테고리 검색으로 주변 주유소 유무 확인, 가격이 없는 주유소를 제외한 뒤의 개수로는 확인하지 않음
- 가격이 없거나 0인 주유소: 목록에서 제외
- 정렬: sortStations
- 근거: https://www.opinet.co.kr/user/custapi/openApiInfoDtl.do?apiId=3

| 결과 항목 | 오피넷 응답 |
| --- | --- |
| id | UNI_ID |
| name | OS_NM |
| value | PRICE |
| filterValues | POLL_DIV_CD를 아래 표의 BRANDS value로 변환, 해당 없음이면 빈 배열 |
| distance | DISTANCE를 km로 변환 |
| lat, lng | GIS_X_COOR, GIS_Y_COOR를 WGS84로 변환 |

| 상표 코드 | BRANDS value |
| --- | --- |
| SKE | sk-energy |
| GSC | gs-caltex |
| SOL | s-oil |
| HDO | hyundai-oilbank |
| RTE, RTO, RTX, NHO | altteul |
| ETC | own-brand |
| 그 외 | 해당 없음 |

빈 배열 확인, search/category
| 항목 | 값 |
| --- | --- |
| category_group_code | OL7, 주유소와 충전소 |
| x, y | 조회 좌표 |
| radius | 오피넷 조회 반경과 같은 상수 |
| size | 15 |
| 요청 횟수 | 1회 |

| 확인 결과 | 처리 |
| --- | --- |
| category_name에 "주유소"가 포함된 항목 있음 | empty_response 오류로 요청 실패 처리 |
| 포함된 항목 없음 | 빈 목록 반환 |
| 확인 요청 실패 | 요청 실패로 처리 |
- 카카오 응답 내용은 반환값에 포함하지 않음
- 근거: https://developers.kakao.com/docs/latest/ko/local/dev-guide

좌표 변환, src/lib/katec.ts
- 사용 범위: 서버 전용, server-only import, proj4 사용
- KATEC: +proj=tmerc +lat_0=38 +lon_0=128 +k=0.9999 +x_0=400000 +y_0=600000 +ellps=bessel +units=m +no_defs
- towgs84: -115.80,474.99,674.11,1.16,-2.31,-1.63,6.43

GET /api/ev-stations
- 파라미터: lat, lng 필수, roundCoords로 반올림한 뒤 조회
- 반환: fetchedAt, stations
- 입력값 오류: 400
- 카카오, 한국환경공단 요청 실패, KAKAO_REST_KEY나 EV_API_KEY 없음: 500, console.error에 오류 종류만 출력
- 조회 순서: 시군구 코드 조회, 시군구별 충전소 조회, 거리 계산, 3km 이하 선택, sortStations로 정렬
- 거리: 반올림한 조회 좌표에서 충전소까지 getDistance로 계산한 직선 거리
- 시군구 하나라도 조회에 실패하면 목록 조회 실패로 처리

시군구 코드 조회, geo/coord2regioncode
| 항목 | 값 |
| --- | --- |
| 좌표 | 조회 좌표, 조회 좌표에서 1.5km와 3km 떨어진 8방향 좌표, 전체 17개 |
| 코드 | region_type이 B인 법정동 코드의 앞 5자리 |
| 일반구 코드 | region_2depth_name이 "○○시 ○○구" 형식이면 앞 5자리의 마지막 자리를 0으로 변경, 예: 수원시 장안구 41111은 41110 |
| 중복 제거 | 일반구 코드를 변경한 뒤 적용, 같은 시의 여러 구는 한 번만 조회 |
| 코드 없음 | region_1depth_name이 빈 글자인 좌표, 예: 바다 |
| 동시 요청 | 최대 10개, requestAll 사용 |
- 하나라도 실패하면 목록 조회 실패로 처리
- 코드가 없는 좌표만 있으면 빈 목록 반환
- 일반구가 있는 시: 카카오는 구 단위 코드, 한국환경공단은 시 단위 코드 사용
- 근거: https://developers.kakao.com/docs/latest/ko/local/dev-guide

한국환경공단 요청, src/lib/ev-charger.ts
| 항목 | 값 |
| --- | --- |
| 요청 주소 | https://apis.data.go.kr/B552584/EvCharger/getChargerInfo |
| serviceKey | EV_API_KEY |
| zscode | 시군구 코드 |
| numOfRows | 2000 |
| pageNo | 1부터, 첫 페이지의 totalCount로 나머지 페이지를 계산해 동시에 요청 |
| dataType | JSON |
| 사용 범위 | 서버 전용, server-only import |
| 제한 시간 | 요청마다 10초 |
| 호출 제한 | 하루 1,000회 |
- resultCode가 00이 아닌 응답, JSON이 아닌 응답, items.item이 배열이 아닌 응답: 요청 실패로 처리
- 시군구의 충전기가 0대인 응답: empty_response 오류로 요청 실패 처리
- 페이지 하나라도 실패하거나 받은 충전기가 totalCount보다 적으면 요청 실패로 처리, 일부만 받은 목록 반환 없음
- 근거: https://www.data.go.kr/data/15076352/openapi.do

충전소 변환
- 제외하는 충전기: limitYn이 Y, delYn이 Y, 좌표가 없거나 유효하지 않은 충전기
- 제외하는 충전소: 남은 충전기 중 output 값이 하나도 없는 충전소
- 묶음: 남은 충전기를 statId로 묶어 충전소 하나로 변환

| 결과 항목 | 한국환경공단 응답 |
| --- | --- |
| id | statId |
| name | statNm, 앞뒤 공백 제거 |
| value | 충전기 output의 최댓값, kW |
| filterValues | 충전기 chgerType을 아래 표로 변환, 중복 제거, EV_TYPES 순서 |
| address | addr, 앞뒤 공백 제거, 첫 단어인 시도 이름을 카카오 지번 주소의 시도 이름으로 변경, 예: 서울특별시 구로구는 서울 구로구 |
| lat, lng | lat, lng를 숫자로 변환, WGS84 |

| chgerType | 이름 | filterValues |
| --- | --- | --- |
| 01 | DC차데모 | chademo |
| 02 | AC완속 | ac |
| 03 | DC차데모+AC3상 | chademo |
| 04 | DC콤보 | dc-combo |
| 05 | DC차데모+DC콤보 | dc-combo, chademo |
| 06 | DC차데모+AC3상+DC콤보 | dc-combo, chademo |
| 07 | AC3상 | 없음 |
| 08 | DC콤보(완속) | dc-combo |
| 09 | NACS | nacs |
| 10 | DC콤보+NACS | dc-combo, nacs |
| 그 외 | | 없음 |
- filterValues가 없는 충전소: 필터를 선택하지 않았을 때만 표시, 마커는 기본 아이콘
- 시도 이름: ev-charger.ts의 SIDO_NAMES, 값은 카카오 지번 주소의 region_1depth_name, 표에 없는 첫 단어는 그대로 사용

서버 저장
| 항목 | getGasStations | getRegionStations |
| --- | --- | --- |
| 방식 | 'use cache: remote', cacheLife | 'use cache: remote', cacheLife |
| 저장 단위 | 반올림한 좌표 | 시군구 코드 |
| 저장 내용 | 변환한 주유소 목록과 fetchedAt | 변환한 충전소 목록과 조회 시각 |
| revalidate | 9분 | 9분 |
| expire | 10분, STATIONS_LIFE | 10분, STATIONS_LIFE |
- revalidate: 새로고침 버튼이 활성화된 뒤 저장된 이전 목록을 받지 않도록 expire보다 짧은 값
- 저장하지 않는 대상: 실패 결과, 카카오 응답, 한국환경공단 응답 원본
- 저장 위치: next.config.ts에 cacheHandlers가 없으면 서버 메모리
- 근거: https://nextjs.org/docs/app/api-reference/directives/use-cache-remote, https://nextjs.org/docs/app/api-reference/functions/cacheLife

GET /api/places
| 파라미터 | 조건 |
| --- | --- |
| query | 필수, 앞뒤 공백 제거 후 1자 이상 100자 이하 |
| page | 1 이상 3 이하 정수, 기본값 1 |
| lat, lng | 선택, 둘 다 있거나 둘 다 없음 |
- 키워드 검색: size 15, lat과 lng 유무와 관계없이 정확도순으로 요청, lat과 lng가 있으면 distance를 받기 위해 x, y 전달
- 주소 검색: size 10, page 1에서만 키워드 검색과 동시에 요청
- 둘 중 하나라도 실패하면 전체 실패로 처리
- page 1 순서: 주소 결과 다음에 키워드 결과
- 주소 결과 순서: lat과 lng가 있으면 가까운 순, 없으면 카카오 응답 순서
- 키워드 결과 순서: lat과 lng가 있으면 요청한 page의 결과 안에서 아래 일치 순위로 정렬, 없으면 카카오 응답 순서
- page 2 이상: 키워드 결과만 반환
- hasMore: 키워드 검색의 meta.is_end가 false이고 page가 3보다 작을 때 true

| 일치 순위 | 조건 | 같은 순위 안의 순서 |
| --- | --- | --- |
| 1 | 이름이 검색어로 시작 | 가까운 순 |
| 2 | 이름 중간이나 끝에 검색어 포함 | 가까운 순 |
| 3 | 그 외 | 가까운 순 |
- 이름과 검색어 비교: 공백 제거, 대소문자 구분 없음

| 결과 항목 | 키워드 결과 | 주소 결과 |
| --- | --- | --- |
| id | 카카오 id | 좌표와 주소를 연결한 값 |
| type | place | address |
| name | place_name | address_name |
| address | road_address_name | road_address의 address_name |
| jibun | address_name | address의 address_name |
| distance | distance를 km로 변환 | getDistance로 계산 |
| lat, lng | y, x를 숫자로 변환 | y, x를 숫자로 변환 |
- 빈 값과 name과 같은 address, jibun: 미전달
- lat과 lng가 없는 요청: distance 미전달

GET /api/address
- 파라미터: lat, lng 필수
- address: 시도, 시군구, 읍면동 이름을 공백으로 연결한 글자, 예: 서울 구로구 구로동, 빈 값은 제외
- 결과가 없으면 address를 빈 글자로 응답

## 상태
| 이름 | 관리 | 처음 값 |
| --- | --- | --- |
| center, area, placeName, origin, search, locating, isMoved, target, radius, selectedFilters, selectedId, refreshing, popup | useImmer 상태 하나 | 기준 위치 없음, area my, 선택한 검색 결과 이름 없음, 거리 계산용 내 위치 없음, 검색 없음, locating false, isMoved false, 탭 'gas', 반경 '3', 필터 선택 없음, 선택한 항목 없음, 새로고침 중인 탭 없음, 열린 팝업 없음 |
| 내 위치, 위치 조회 상태 | useGeolocation | 내 위치 없음, loading |
| 목록, 조회 시각, 조회 진행 여부, 조회 실패 여부 | useQuery | 목록과 조회 시각 없음, 기준 위치를 지정한 뒤 조회 시작 |
| 검색 결과, 다음 페이지 여부 | useInfiniteQuery | 결과 없음, 검색한 뒤 조회 시작 |
| 기준 위치의 주소 | useQuery | 주소 없음, 기준 위치를 지정한 뒤 조회 시작 |
| panel | useState | height 0, dragging false |
| isPanelClosed | useState | false |

| 이름 | 내용 |
| --- | --- |
| area | my 내 위치 기준, this 검색하거나 지도에서 고른 위치 기준 |
| placeName | 선택한 검색 결과 이름, 검색 결과로 기준 위치를 변경할 때만 지정 |
| origin | 목록의 거리 계산에 사용하는 내 위치 |
| search | 마지막 검색어와 검색 시점의 내 위치 |
| locating | 내 위치가 없을 때 현재 위치로 이동을 요청한 상태 |
| isMoved | 사용자가 지도를 이동해 다시 찾기 버튼을 표시하는 상태 |
| popup | 열린 팝업 하나, location 위치 권한 안내, refresh 새로고침 실패 안내, search 주소 검색 |
| isPanelClosed | 목록 패널을 접은 상태, ListPanel의 onClosedChange로 받은 값, 768 이상에서만 변경 |

위치 값
| 이름 | 내용 |
| --- | --- |
| 내 위치 | 브라우저에서 조회한 최신 위치, 지도의 내 위치 표시와 길찾기 출발지에 사용 |
| 기준 위치, center | 목록 조회, 주소 변환, 지도 center에 사용, 처음 조회한 내 위치로 지정, 현재 위치로 이동 클릭 시 최신 내 위치로, 검색 결과 선택 시 결과 좌표로, 다시 찾기 클릭 시 지도의 보이는 영역 가운데 좌표로 변경 |
| 거리 계산용 내 위치, origin | 처음 조회한 내 위치로 지정, 기준 위치를 바꿀 때 최신 내 위치로 변경 |
- 내 위치 변경: 지도의 내 위치 표시와 길찾기 출발지만 변경, 기준 위치, 목록, 거리 유지
- 처음 조회한 내 위치를 기준 위치로 지정: 기준 위치가 없을 때만 실행, 먼저 검색하거나 지도에서 고른 위치 유지
- 기준 위치 변경: center, area, placeName, origin, selectedId, locating, isMoved를 함께 변경, 좌표가 바뀔 때만 선택한 항목 해제
- locating 해제: 위치를 받은 뒤, 권한 차단과 조회 실패 결과를 받은 뒤, 기준 위치를 변경한 뒤
- 지도 center: 반올림하지 않은 기준 위치

기준 위치별 화면
| 기준 위치 | 위치 조회 상태 | 목록 | 마커 | 지도 center | 주소 버튼 글자 |
| --- | --- | --- | --- | --- | --- |
| 없음 | loading | 스켈레톤 | 없음 | 서울시청 | 위치 확인 중 |
| 없음 | denied, failed | 위치 없음 화면 | 없음 | 서울시청 | 위치를 설정해 주세요 |
| 있음 | 모든 상태 | 로딩과 표시 조건 기준 | 로딩과 표시 조건 기준 | 기준 위치 | 주소 버튼 표 기준 |
- 내 위치 표시: 위치를 조회한 뒤 표시, 기준 위치와 관계없음
- 조회 시각: 기준 위치의 조회 결과가 있을 때만 표시
- 타이틀, 탭, 필터, 반경: 모든 상태에서 출력과 조작 가능
- 타이틀: area my는 "내 주변", this는 "이 주변"

주소 버튼, 기준 위치가 있을 때
| 주소 변환 상태 | area my | area this, placeName 있음 | area this, placeName 없음 |
| --- | --- | --- | --- |
| 변환 중 | 위치 확인 중 | 위치 확인 중 | 위치 확인 중 |
| 변환 완료 | 변환한 주소 | 변환한 주소 | 변환한 주소 |
| 변환 실패, 결과 없음 | 현재 위치 | placeName | 선택한 위치 |
- 긴 글자: CapsuleButton의 한 줄 처리 기준 적용, 화면 가로 넘침 없음

다시 찾기 버튼
- 위치: div.address 안, isMoved가 true이면 주소 버튼 대신 표시
- 표시 기준: Map의 onMove로 받은 좌표와 기준 위치를 roundCoords로 반올림해 비교, 다르면 true, 같으면 false, 기준 위치가 없으면 항상 true
- 목록 로딩과 위치 조회 중에도 표시
- key: 주소 버튼 address, 다시 찾기 버튼 refresh, 아이콘 회전 상태가 다른 버튼에 남지 않도록 구분

| 구분 | 시점 |
| --- | --- |
| isMoved를 false로 변경 | 기준 위치 변경, 현재 위치로 이동이나 같은 좌표의 검색 결과 선택으로 moveToCenter 실행, 반경 변경으로 moveToCenter 실행, 기준 위치와 반올림한 좌표가 같은 상태에서 다시 찾기 클릭 |
| isMoved 유지 | 탭 전환, 필터 변경, 새로고침, 마커와 카드 선택, 바텀 시트 높이 변경, 검색 팝업 열기와 닫기 |

다시 찾기 클릭
| 항목 | 값 |
| --- | --- |
| 좌표 | 클릭 시점에 Map ref의 getCenter로 받은 값 |
| 기준 위치 | 해당 좌표로 변경, area this, placeName 없음, origin은 최신 내 위치 |
| 유지 | 탭, 반경, 필터, 바텀 시트 높이, 지도 확대 레벨 |
- 반올림한 좌표가 기준 위치와 같을 때: 기준 위치와 area 변경 없이 isMoved만 false로 변경
- 위치 조회 중 클릭: 나중에 받은 내 위치는 origin에만 지정
- 권한 차단, 조회 실패에서 클릭: 위치 없음 화면 대신 목록 표시, 거리와 길찾기 출발지 없음

위치 없음 화면, Empty
| 항목 | 값 |
| --- | --- |
| title | 현재 위치를 확인할 수 없습니다. |
| message | 위치 권한을 허용하거나\n주소를 검색해 주세요. |
| button | label 주소 검색, icon search-status, motion true |
- icon 없음

목록 조회 실패 화면, Empty
| 항목 | 값 |
| --- | --- |
| type | error |
| title | {주유소 또는 충전소} 정보를 불러오지 못했습니다. |
| message | 잠시 후 다시 시도해 주세요. |
| button | label 다시 시도, icon refresh-line |
- 표시 조건: 조회 결과가 없는 상태에서 조회 실패
- 마커, 조회 시각: 표시 없음
- 지도, 내 위치, 주소 버튼, 탭, 반경, 필터: 표시와 조작 유지
- 다시 시도: 새로고침과 같은 조회 실행, 조회 중 스켈레톤 표시
- 다시 시도 실패: 팝업 없이 같은 화면 표시

새로고침 실패 안내 팝업, Alert
| 항목 | 값 |
| --- | --- |
| title | 새 정보를 불러오지 못했습니다. |
| description | 이전 목록을 표시합니다.\n잠시 후 다시 시도해 주세요. |
| confirmLabel | 다시 시도 |
| closeLabel | 기본값 |
- 열림: 이전 목록이 있는 상태에서 사용자가 누른 새로고침이 실패했을 때
- 열지 않는 조건: 1시간 단위 자동 갱신 실패, 새로고침 중 탭이나 기준 위치 변경, 다른 팝업이 열린 상태
- 다시 시도: 팝업을 닫고 새로고침 실행
- 이전 목록, 마커, 조회 시각: 유지

위치 권한 안내 팝업, Alert
| 항목 | 값 |
| --- | --- |
| title | 위치 권한이 꺼져 있습니다. |
| description | 브라우저 설정에서 위치 권한을 허용하거나\n주소를 검색해 위치를 정해 주세요. |
| confirmLabel | 주소 검색 |
| closeLabel | 기본값 |
- 열림: 권한 차단 결과를 받을 때, 조회 실패에서는 열지 않음
- 다른 팝업이 열린 동안 받은 권한 차단 결과: 안내 팝업을 열지 않음
- 닫힘: 닫기, 주소 검색, 딤 클릭, Esc
- 주소 검색: 안내 팝업을 닫고 검색 팝업 열기
- 닫은 뒤 화면: 기준 위치가 없으면 위치 없음 화면, 있으면 기존 목록

주소 검색 팝업, Search
| prop | 값 |
| --- | --- |
| keyword | search의 검색어 |
| results | 불러온 모든 페이지의 검색 결과 |
| loading | 검색 후 첫 페이지를 불러오는 중이면 true |
| hasMore | hasNextPage |
| loadingMore | isFetchingNextPage |
| error | isError |
- 열기: 주소 버튼, 위치 없음 화면의 주소 검색, 위치 권한 안내 팝업의 주소 검색
- onSearch: 검색어와 현재 내 위치를 search에 저장해 조회 시작
- 같은 검색어 다시 검색: 이전 요청이 실패한 상태이면 다시 요청, 성공한 결과가 있으면 기존 결과 사용
- onMore: 조회 중이 아닐 때만 다음 페이지 요청, 실패한 뒤 다시 누르면 같은 페이지 요청
- onLocate: 현재 위치로 이동과 같은 동작
- onSelect: 기준 위치를 결과 좌표로, area를 this로, placeName을 결과 이름으로 변경
- 다시 열기: 마지막 검색어와 결과 표시, 현재 위치로 이동을 실행한 뒤에도 유지
- 검색 후 유지: 탭, 반경, 필터, 바텀 시트 높이

탭 전환
| 대상 | 전환 시 |
| --- | --- |
| target | 선택한 탭 값으로 변경 |
| radius | 유지 |
| selectedFilters | 선택 없음으로 변경 |
| selectedId | 선택 없음으로 변경 |
| 바텀 시트 높이 | 유지 |
| 지도 위치, 확대 레벨 | 유지 |
| 목록, 마커, 조회 시각 | 선택한 탭의 결과로 함께 변경, 조회 결과가 없으면 로딩 표시 |
| refreshing | 탭별 값 유지 |

## 표시 조건
| 구분 | 주유소 | 충전소 |
| --- | --- | --- |
| 반경 | 거리가 반경 이하 | 거리가 반경 이하 |
| 필터 | 선택한 브랜드 중 하나에 해당 | filterValues에 선택한 충전 타입이 하나 이상 포함 |
| 필터 선택 없음 | 전체 | 전체 |
| 정렬 | 최저가순, 가격이 같으면 가까운 순 | 가까운 순 |
| 반경 판정 거리 | 조회 결과의 distance | 조회 결과의 distance |
| 카드와 마커의 value | 휘발유 가격 | 최대 출력 |

| 상태 | 카드에 표시하는 거리 | 가까운 순 기준 |
| --- | --- | --- |
| area my | 조회 결과의 distance | 조회 결과의 distance |
| area this, origin 있음 | origin에서 해당 항목까지의 직선 거리 | 카드에 표시하는 거리 |
| area this, origin 없음 | 출력 없음 | 조회 결과의 distance |

- 반경이나 필터를 바꿔 선택한 항목이 결과에서 빠지면 선택 해제, 결과에 남아 있으면 선택 유지
- 반경이나 필터를 바꿔도 바텀 시트 높이 유지

빈 화면, Empty
- icon location-radius, highlight는 반경 글자, 예: 3km
- 빈 화면에서도 지도와 내 위치 표시

| 선택한 필터 | 주유소 title | 충전소 title |
| --- | --- | --- |
| 1개 | 현재 {반경}km 안에\n{브랜드 이름} 주유소가 없습니다. | 현재 {반경}km 안에\n{충전 타입 이름} 충전소가 없습니다. |
| 2개 이상 | 현재 {반경}km 안에\n선택한 브랜드의 주유소가 없습니다. | 현재 {반경}km 안에\n선택한 충전 타입의 충전소가 없습니다. |
| 없음 | 현재 {반경}km 안에\n주유소가 없습니다. | 현재 {반경}km 안에\n충전소가 없습니다. |

## 로딩, 새로고침
| 시점 | 목록 | 마커 | 시각 |
| --- | --- | --- | --- |
| 기준 위치 없이 위치 조회 중 | 스켈레톤 | 표시 없음 | 표시 없음 |
| 탭과 기준 위치의 데이터를 처음 불러오는 중 | 스켈레톤 | 표시 없음 | 표시 없음 |
| 새로고침 클릭 후 불러오는 중 | 스켈레톤 | 표시 없음 | 이전 조회 시각 |
| 1시간 단위 자동 갱신 중 | 이전 목록 유지 | 이전 마커 유지 | 이전 조회 시각 |
| 불러오기 완료 | 새 목록 | 새 마커 | 새 조회 시각 |
| 처음 조회 실패 | 목록 조회 실패 화면 | 표시 없음 | 표시 없음 |
| 새로고침, 자동 갱신 실패 | 이전 목록 유지 | 이전 마커 유지 | 이전 조회 시각 |
| 1시간 안에 불러온 탭, 기준 위치로 변경 | 스켈레톤 없이 목록 | 표시 | 해당 결과의 조회 시각 |

- 로딩 여부: 선택한 탭의 조회 결과가 없거나, 선택한 탭이 새로고침 중이고 조회가 진행 중이면 true, 기준 위치 없이 권한 차단이나 위치 조회 실패이거나 목록 조회 실패 화면이면 false, ListPanel의 loading에 전달
- 불러오기 완료 후 목록: Skeleton의 전환이 끝난 뒤 새 목록만 표시, skeleton.md 기준
- 내 위치: 목록 로딩과 관계없이 표시
- 반경, 필터 변경: 조회 없음, 불러온 목록에서 표시 조건으로 계산
- 빈 화면: 로딩 중 출력 없음

새로고침
- 대상: 선택한 탭의 목록만 조회, 기준 위치가 없으면 목록 대신 위치 다시 조회
- refreshing: 클릭한 탭의 값을 true로 변경, 조회가 끝나면 같은 탭의 값을 false로 변경
- 불러오는 중 다시 클릭: refetch의 cancelRefetch false로 진행 중인 요청 결과 사용, https://tanstack.com/query/latest/docs/framework/react/reference/interfaces/RefetchOptions
- 유지: 탭, 반경, 필터, 바텀 시트 높이, 지도 위치와 확대 레벨
- 선택한 항목: 새 결과에 같은 id가 있으면 선택 유지, 없으면 선택 표시 없음, 자동 갱신도 같은 기준 적용
- 선택 계산: 렌더링 중 현재 결과에 selectedId와 같은 id가 있을 때만 ListPanel과 Map에 전달

새로고침 제한, useRefreshLock
| 상태 | 새로고침 버튼 |
| --- | --- |
| 목록 있음, fetchedAt부터 10분 미만 | 비활성, 남은 시간 |
| 목록 있음, fetchedAt부터 10분 이상 | 활성, 아이콘 |
| 새로고침 실패로 이전 목록 표시 중 | 활성, 아이콘 |
| 목록 없음, 처음 조회 실패, 기준 위치 없음 | 활성, 아이콘 |
- 대상: 주유소, 전기 탭 공통, 선택한 탭의 fetchedAt으로 계산, 탭을 바꾸면 선택한 탭의 남은 시간 표시
- 목록 있음: 조회 결과를 받은 상태, 목록이 0개인 결과 포함
- 반환: 제한 중이면 제한 종료 시각 ms, 아니면 undefined, ListPanel의 refreshLockedUntil에 전달
- 10분이 지난 시점: setTimeout으로 화면 조작 없이 활성화
- 화면이 보이지 않던 동안 멈춘 타이머: visibilitychange에서 남은 시간을 다시 계산
- fetchedAt 변경: 새 값으로 다시 계산, 새 목록을 화면에 표시하기 전에 비활성으로 변경
- 10분이 지난 목록으로 변경: 화면에 표시하기 전에 활성으로 변경
- 남은 시간 표시: remaining-time.md 기준, 1초 갱신은 RemainingTime에서만 실행, NearFuel과 Map은 다시 렌더링하지 않음
- 제한 종료: 버튼 활성화와 함께 아이콘으로 변경

## 지도 확대 레벨
| 반경 | 1023 이하, level | 1024 이상, pcLevel |
| --- | --- | --- |
| 1km | 6 | 5 |
| 2km | 7 | 6 |
| 3km | 7 | 6 |
- 기준: 배치 기준 768과 별도로 1024 적용, 768 이상 1023 이하는 PC 배치에서 level 사용
- 위치: NearFuel.tsx의 MAP_LEVELS, 주유소와 충전소 공통, Map의 level과 pcLevel에 전달
- 반경 변경: Map ref의 moveToCenter에 반경별 확대 레벨을 전달해 확대 레벨 변경 후 기준 위치를 보이는 영역 가운데에 표시, 확대 레벨이 같은 반경으로 바꿔도 실행
- 기준 위치가 없을 때 반경 변경: 선택한 반경과 확대 레벨만 변경, isMoved 유지
- 탭 전환, 필터 변경: 지도 위치와 확대 레벨 유지

## 동작
- 탭 전환: ListPanel의 onTargetChange에서 target 변경, ListPanel, PageTitle, 마커에 같은 target 전달
- 선택: selectedId 하나를 ListPanel과 Map에 전달, 카드와 마커 중 어느 쪽을 눌러도 같은 id 선택
- 선택한 항목을 다시 누르면 선택 해제, 해제 시 지도와 목록 이동 없음
- 바텀 시트: onHeightChange 값을 Map의 panelHeight, panelDragging에 전달
- 왼쪽 패널: 접힘 상태 기준으로 Map의 panelWidth에 전달, 768 이상에서 적용
- 기준 위치 변경: 지도는 Map의 center 변경으로 이동, 좌표가 같으면 Map ref의 moveToCenter 실행
- 현재 위치로 이동: 기준 위치를 최신 내 위치로, area를 my로 변경, search 유지
- 내 위치가 없을 때 현재 위치로 이동: locating을 true로 변경하고 위치 다시 조회, 위치를 받으면 기준 위치를 내 위치로 변경
- 검색하거나 지도에서 고른 위치가 있을 때 권한 차단, 조회 실패: 기준 위치와 목록 유지, 권한 차단이면 위치 권한 안내 팝업 표시
- 마커를 가리는 요소: 주소 버튼 div.address, 현재 위치로 이동 버튼 div.location, 여닫기 버튼 button.toggle
- 마커를 가리는 요소 전달: div.address와 ListPanel ref의 getCovers 결과를 합쳐 Map의 getCovers에 전달

접힘 상태, 768 이상
| 항목 | 펼침 | 접힘 |
| --- | --- | --- |
| Map의 panelWidth | LIST_PANEL_WIDTH | 0 |
| main 클래스 | 없음 | is-panel-closed |
| 주소 버튼, 다시 찾기 버튼 위치 | 패널을 뺀 영역의 가로 가운데 | 화면 가로 가운데 |
| 다시 찾기, 현재 위치로 이동, 반경 변경, 주소 검색, 마커와 카드 선택의 기준 영역 | 패널을 뺀 영역 | 지도 전체 |
- 여닫기 버튼을 끄는 중: 버튼 위치와 panelWidth 유지, 놓은 뒤 접힘 상태가 바뀌면 변경
- 접을 때: 지도 이동 없음
- 펼칠 때: map.md의 펼칠 때 기준 적용, Map의 moved에 isMoved 전달
- 767 이하: 접힘 상태를 유지하고 화면에는 적용하지 않음, 768 이상으로 돌아오면 다시 적용

## 스타일
| 대상 | 값 |
| --- | --- |
| nearfuel | position relative, mx.flex 세로 배치, mx.viewport-height(min-height) |
| map-area | position relative, mx.flex 세로 배치, 남은 높이 채움 |
| address | position absolute, 위 12, 왼쪽 --nearfuel-address-left, 가로 이동 --nearfuel-address-offset-x, 너비 max-content, 최대 너비 100% - --nearfuel-panel-width - --nearfuel-padding-x * 2, 768 이상 left, max-width 전환 |

화면 기준
| 화면 너비 | 배치 | 좌우 여백 | 지도 확대 레벨 |
| --- | --- | --- | --- |
| 767 이하 | 모바일 배치, 바텀 시트 | 16 | level |
| 768 이상 1023 이하 | PC 배치, 왼쪽 패널 420 | 32 | level |
| 1024 이상 | PC 배치, 왼쪽 패널 420 | 32 | pcLevel |
- 기기 종류와 화면 방향은 구분하지 않고 너비로만 구분

화면별 값
| 변수 | 기본 | 360 미만 | 768 이상, 펼침 | 768 이상, 접힘 |
| --- | --- | --- | --- | --- |
| --nearfuel-padding-x | v.$screen-padding-x mobile | 기본과 동일 | v.$screen-padding-x pc | 펼침과 동일 |
| --nearfuel-panel-width | 0 | 기본과 동일 | 목록 패널 너비 | 기본과 동일 |
| --nearfuel-address-left | 50% + --nearfuel-panel-width의 절반 | --nearfuel-padding-x | 기본과 동일 | 기본과 동일 |
| --nearfuel-address-offset-x | -50% | 0 | 기본과 동일 | 기본과 동일 |

- 화면 구분: mx.mobile-min, mx.tablet
- 목록 패널 너비: v.$near-width list-panel과 src/constants/list-panel.ts의 LIST_PANEL_WIDTH
- address left, max-width 전환: v.$near-duration list-panel 0.3초 ease-out, 패널 여닫기 전환과 같은 변수, 768 이상이고 동작 줄이기 미설정일 때만 적용
- address 표시 순서: 마크업 순서로 지도 위에 표시, z-index 지정 없음
- address 너비: 버튼 너비만 차지해 버튼 양옆의 지도 드래그 가능

## 접근성
- main: 페이지에 하나만 출력
- h1: 화면에 표시하지 않는 페이지 제목, area my는 "내 주변 주유소"와 "내 주변 충전소", this는 "이 주변 주유소"와 "이 주변 충전소"
- Tab 순서: 반경, 목록 패널, 지도 마커, 주소 버튼 또는 다시 찾기 버튼
- 카드와 마커의 선택 상태: 같은 id의 aria-pressed를 함께 변경
- 주소 버튼 aria-label: 변환한 주소, "현재 위치", "선택한 위치", placeName이면 미전달로 CapsuleButton 기본값 "현재 기준 위치 {글자}, 위치 검색" 사용, "위치 확인 중"과 "위치를 설정해 주세요"이면 "{글자}, 위치 검색" 전달
- 다시 찾기 버튼: 버튼 글자를 이름으로 사용, aria-label 없음
- 주소 버튼과 다시 찾기 버튼이 바뀔 때: 사라지는 버튼에 포커스가 있었으면 새 버튼으로 스크롤 없이 포커스 이동, 포커스가 다른 곳에 있으면 이동 없음
- 목록 조회 실패 화면: 낭독은 empty.md 기준, 다시 시도를 실행할 때 다시 시도 버튼에 포커스가 있었으면 선택한 탭으로 스크롤 없이 포커스 이동, 포커스가 다른 곳에 있으면 이동 없음
- 새로고침 제한: 포커스 이동과 aria-label은 list-panel.md 기준
- 새로고침 실패 안내 팝업: 포커스 이동과 복귀는 alert.md 기준
- 위치 권한 안내 팝업: 포커스 이동과 복귀는 alert.md 기준, 페이지를 열 때 표시된 팝업은 닫은 뒤 포커스를 복귀할 요소 없음
- 주소 검색 팝업: 포커스 이동과 복귀는 search.md 기준, 팝업을 열 때 포커스가 있던 버튼이 닫은 뒤 화면에 없으면 표시 중인 주소 버튼 또는 다시 찾기 버튼으로 이동
- Safari에서 마우스나 터치로 연 팝업: 버튼에 포커스가 생기지 않으므로 닫은 뒤 포커스 이동 없음, https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button#clicking_and_focus

## 스토리
- title "Pages/NearFuel", layout fullscreen
- 화면 너비: Storybook viewport
- QueryClient: 스토리를 표시할 때마다 새로 생성, 내 위치와 선택할 검색 결과의 주유소, 전기 탭 조회 결과와 주소, 위치 검색 결과를 미리 지정, 실제 오피넷, 한국환경공단, 카카오 로컬 API 요청 없음, retryDelay 0, fetchedAt 2026-12-25T09:05:00+09:00
- 주유소 Mock 목록: mock-stations.json의 price를 value, brand를 filterValues로 변환하고 sortStations로 정렬
- 충전소 Mock 목록: mock-ev-stations.json의 power를 value, types를 filterValues로 변환하고 sortStations로 정렬
- Mock 좌표 이동: 내 위치와 조회 기준 위치의 차이만큼 이동, 두 위치 모두 반올림한 값으로 계산, 거리와 주소는 JSON 값 유지
- LoadError의 QueryClient: 내 위치의 주유소 조회 결과만 제외
- Loading의 QueryClient: 내 위치의 주소를 미리 지정, 주유소와 전기 탭의 끝나지 않는 조회를 미리 시작
- 주소: 내 위치 서울 구로구 구로동, 선택한 검색 결과 경기 부천시 중동, 지도를 드래그한 위치 서울 구로구 가리봉동
- 위치 검색: 검색어 "중동역", 결과 "중동역 1호선", "신중동역 7호선", 가상 주소
- 위치 조회: beforeEach에서 navigator.geolocation의 watchPosition을 대체해 실제 권한 요청 없음, 스토리가 끝나면 원래 값으로 복원
- 내 위치: lat 37.4852, lng 126.9014, LocationDenied, NoLocation, SearchedNoLocation은 권한 차단

| 스토리 | 내용 |
| --- | --- |
| Default | 모바일 390×844 |
| Tablet | 태블릿 768×1024, 주유소 탭 |
| Pc | PC 1440×900 |
| PcClosed | PC 1440×900, 패널을 접은 상태, 주소 버튼은 화면 가운데 |
| Loading | 모바일 390×844, 주유소 탭, 로딩 상태 유지 |
| LoadError | 모바일 390×844, 처음 조회 실패, 오류 화면과 다시 시도 버튼 |
| RefreshError | 모바일 390×844, 새로고침 실패, 이전 목록과 안내 팝업 |
| RadiusSelect | 모바일 390×844, 반경 목록 열림 |
| BrandFilter | 모바일 390×844, S-OIL 선택, 주유소 2개 |
| NoResult | 모바일 390×844, 반경 1km, 현대오일뱅크 선택, 빈 화면 |
| Ev | 모바일 390×844, 전기 탭, 충전소 7개 |
| EvTypeFilter | 모바일 390×844, 전기 탭, DC콤보 선택, 충전소 4개 |
| EvNoResult | 모바일 390×844, 전기 탭, 반경 1km, AC완속 선택, 빈 화면 |
| LocationDenied | 모바일 390×844, 권한 차단, 팝업 열림 |
| NoLocation | 모바일 390×844, 권한 차단, 팝업을 닫은 뒤 위치 없음 화면 |
| SearchOpen | 모바일 390×844, 주소 버튼 클릭, 검색 팝업 열림 |
| Searched | 모바일 390×844, "중동역 1호선" 선택, 타이틀 "이 주변", 내 위치 기준 거리 |
| SearchedNoLocation | 모바일 390×844, 권한 차단, 안내 팝업의 주소 검색에서 "중동역 1호선" 선택, 거리 없음 |
| MapMoved | 모바일 390×844, 지도를 드래그한 뒤 다시 찾기 버튼 표시 |
| MapSearched | 모바일 390×844, 다시 찾기 클릭 후 화면, 타이틀 "이 주변", 내 위치 기준 거리 |
- Default, Tablet, Pc, Loading, LoadError, LocationDenied를 제외한 스토리: play 함수로 화면을 조작해 상태 표시
- LoadError: play 함수에서 다시 시도 버튼이 표시될 때까지 대기
- RefreshError, LocationDenied, SearchOpen: play 함수에서 팝업의 열림 애니메이션 종료까지 대기
- LoadError, RefreshError: beforeEach에서 fetch를 대체해 /api/gas-stations에 상태 코드 500 응답
- MapMoved, MapSearched: 카카오맵의 내 위치가 표시된 뒤 userEvent.pointer로 지도를 오른쪽으로 100px 드래그
- Ev, EvTypeFilter, EvNoResult: beforeEach에서 fetch를 대체해 새로고침의 /api/ev-stations 요청에 현재 시각의 충전소 Mock 목록 응답
- MapSearched: beforeEach에서 fetch를 대체해 /api/address에 지정한 주소, /api/gas-stations와 /api/ev-stations에 드래그한 위치로 좌표를 이동한 Mock 목록 응답

## 미정
- 지도 불러오기 실패 화면
- 실제 데이터를 연결한 뒤 확대 레벨 표 값 재확인
