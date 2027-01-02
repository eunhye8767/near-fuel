# NearFuel

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2GasRadius, V2GasBrand, V2GasEmpty, V2GasLoading, V2GasNoLocPopup, V2GasNoLocation, V2Ev, V2EvSelect, V2EvEmpty, V2Pc
- 파일: src/components/near-fuel/NearFuel.tsx, NearFuel.module.scss, NearFuel.stories.tsx, stations.ts, src/hooks/useGeolocation.ts
- 페이지: src/app/(projects)/near-fuel/page.tsx, 서버 컴포넌트, metadata 선언, NearFuel 출력
- 데이터: src/data/mock-stations.json, src/data/mock-ev-stations.json, src/constants/brand.ts, src/constants/ev-type.ts, src/constants/list-panel.ts
- 사용 컴포넌트: ListPanel, PageTitle, Empty, Map, CapsuleButton, Alert
- layer: 화면 스타일이므로 layer 밖에 작성
- 범위: 내 위치 조회, 기준 위치별 목록 조회, 처음 로딩, 새로고침, 1시간 단위 자동 갱신, 조회 시각 표시, 주유소, 전기 탭 전환, 반경과 필터에 따른 목록과 마커 변경, 빈 화면, 반경별 지도 확대 레벨, 마커와 카드 선택 연동, 바텀 시트 높이와 지도 연동, 현재 위치로 이동, 위치 권한 안내 팝업, 위치 없음 화면, 길찾기 출발지
- 범위 제외: 실제 API 요청, 목록 조회 오류 화면, 주소 글자 변환, 주소 검색 팝업, 이 위치에서 다시 찾기, 기기 방향 센서, 지도 불러오기 실패 화면

## 구조
```
main.nearfuel
├ h1.sr-only
├ ListPanel
├ div.map-area
│ ├ Map
│ └ div.address
│   └ CapsuleButton variant address
└ Alert
```
- ListPanel title: PageTitle area "my", target은 선택한 탭
- ListPanel 위치: main 바로 아래, useSheetDrag가 부모 요소 높이를 기준으로 사용

## 데이터
| 이름 | 위치 | 내용 |
| --- | --- | --- |
| BRANDS | src/constants/brand.ts | 상표 목록, FilterChipItem[], 시안 칩 순서 |
| EV_TYPES | src/constants/ev-type.ts | 충전 타입 목록, FilterChipItem[], 시안 칩 순서 |
| mock-stations.json | src/data | Mock 주유소 7개, 가격 오름차순 |
| mock-ev-stations.json | src/data | Mock 충전소 7개, 거리 오름차순 |
| LIST_PANEL_WIDTH | src/constants/list-panel.ts | 목록 패널 너비 420, Map의 panelWidth에 전달 |
| MOCK_STATIONS | stations.ts | 주유소, 충전소별 Mock 목록, 공통 항목으로 변환하고 정렬한 값 |
| stationsQuery | stations.ts | target과 기준 위치를 받아 목록 조회 옵션 반환, queryOptions 사용 |
| TARGETS | NearFuel.tsx | 주유소, 충전소별 문구, 필터, 기본 마커 아이콘 |

- 주유소 항목: id, name, brand, price, distance, address, lat, lng
- 충전소 항목: id, name, types, power, distance, address, lat, lng
- types: EV_TYPES의 value 배열
- power: 최대 출력 kW
- 공통 항목: MOCK_STATIONS에서 price와 power는 value, brand와 types는 filterValues 배열로 변환, 이후 처리는 주유소와 충전소가 같은 함수 사용
- 목록과 마커: 표시 조건과 정렬을 적용한 같은 결과에서 생성, 같은 id 사용
- 주유소 마커 아이콘: brand와 value가 같은 BRANDS 항목의 icon 또는 logo, 일치하는 항목이 없으면 icon gas-station-line
- 충전소 마커 아이콘: types가 1개이면 value가 같은 EV_TYPES 항목의 icon, 그 외에는 ev-multi-line, 필터를 선택해도 유지
- 길찾기 href: 내 위치가 있으면 https://map.kakao.com/link/from/내 위치,{lat},{lng}/to/{이름},{lat},{lng}, 없으면 https://map.kakao.com/link/to/{이름},{lat},{lng}
- 길찾기 href의 이름: encodeURIComponent 적용, https://apis.map.kakao.com/web/guide/#routeurl

고정 값
| 대상 | 값 |
| --- | --- |
| 기준 위치가 없을 때 지도 center | 서울시청, lat 37.5665, lng 126.978 |
| Mock 좌표의 기준 위치 | lat 37.4852, lng 126.9014 |
| 길찾기 출발지 이름 | 내 위치 |
| 주소 버튼 글자 | 위치 조회 상태별 화면 표 기준 |

## 조회
내 위치, useGeolocation
| 항목 | 값 |
| --- | --- |
| 조회 | watchPosition, 언마운트 시 clearWatch 실행 |
| enableHighAccuracy | true |
| timeout | 10초 |
| maximumAge | 1분 |
| 인자 | onDenied, 권한 차단 결과를 받을 때마다 실행 |
| 반환 | location 내 위치, status 위치 조회 상태, retry 다시 조회 함수 |

| status | 조건 |
| --- | --- |
| loading | 첫 결과를 받기 전, 서버 렌더링과 첫 화면 |
| success | 위치 조회 완료 |
| denied | 오류 코드 PERMISSION_DENIED |
| failed | 그 외 오류 코드, Geolocation API 미지원 |
- heading: coords.heading이 유효한 숫자일 때만 location에 포함
- 위치를 조회한 뒤 발생한 오류: 마지막 내 위치와 상태 유지, onDenied 실행 없음
- 조회 실패 뒤 위치를 받으면 success로 변경
- 다시 조회: 기존 watch 해제 후 새로 시작, 결과를 받을 때까지 이전 상태 유지
- 근거: https://www.w3.org/TR/geolocation/, https://developer.mozilla.org/docs/Web/API/Geolocation/watchPosition

목록, stationsQuery
- 위치: stations.ts, NearFuel에서 useQuery로 사용
- queryKey: ['near-fuel', 'stations', target, { lat, lng }], 탭과 기준 위치별로 조회 결과 구분
- queryKey와 조회의 lat, lng: 기준 위치를 소수점 셋째 자리로 반올림, 약 100m 안의 위치 차이로 다시 조회하지 않는 값
- 기준 위치가 없을 때: queryFn에 skipToken을 전달해 조회 실행 없음, https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries
- 결과: fetchedAt, stations
- fetchedAt: 조회한 시각의 ISO 문자열, NearFuel에서 Date로 변환해 ListPanel에 전달
- stations: 공통 항목으로 변환하고 정렬한 전체 목록
- Mock 조회 함수: requestStations, 0.5초 후 조회 시각과 좌표를 이동한 MOCK_STATIONS 반환
- Mock 좌표 이동: Mock 좌표의 기준 위치와 조회 기준 위치의 차이만큼 이동, 두 위치 모두 반올림한 값으로 계산, 거리와 주소는 JSON 값 유지
- 실제 API 연결: requestStations만 교체, 같은 형식의 결과 반환

| 옵션 | 값 |
| --- | --- |
| staleTime | 1시간 |
| gcTime | 브라우저 1시간, 서버 Infinity |
| refetchInterval | 1시간 |
- 1시간: stations.ts의 상수 HOUR 하나로 작성
- gcTime 서버 값: 렌더링마다 1시간 타이머가 생겨 메모리를 점유하지 않는 값, https://tanstack.com/query/latest/docs/framework/react/guides/ssr
- 그 외 옵션: 기본값, 화면이 보이지 않는 동안 자동 갱신 중지, 다시 볼 때 조회한 지 1시간이 지났으면 갱신

## 상태
| 이름 | 관리 | 처음 값 |
| --- | --- | --- |
| center, target, radius, selectedFilters, selectedId, refreshing | useImmer 상태 하나 | 기준 위치 없음, 탭 'gas', 반경 '3', 필터 선택 없음, 선택한 항목 없음, 새로고침 중인 탭 없음 |
| 내 위치, 위치 조회 상태 | useGeolocation | 내 위치 없음, loading |
| 목록, 조회 시각, 조회 진행 여부 | useQuery | 목록과 조회 시각 없음, 기준 위치를 지정한 뒤 조회 시작 |
| panel | useState | height 0, dragging false |
| isAlertOpen | useState | false |

위치 값
| 이름 | 내용 |
| --- | --- |
| 내 위치 | 브라우저에서 조회한 최신 위치, 지도의 내 위치 표시와 길찾기 출발지에 사용 |
| 기준 위치, center | 목록 조회와 지도 center에 사용, 처음 조회한 내 위치로 지정, 현재 위치로 이동 클릭 시 최신 내 위치로 변경 |
- 내 위치 변경: 지도의 내 위치 표시와 길찾기 출발지만 변경, 기준 위치와 목록 유지
- 기준 위치 변경: 선택한 항목 해제
- 지도 center: 반올림하지 않은 기준 위치

위치 조회 상태별 화면
| 상태 | 목록 | 마커 | 내 위치 | 지도 center | 주소 버튼 글자 |
| --- | --- | --- | --- | --- | --- |
| 조회 중, loading | 스켈레톤 | 없음 | 없음 | 서울시청 | 위치 확인 중 |
| 조회 완료, success | 로딩과 표시 조건 기준 | 로딩과 표시 조건 기준 | 표시 | 기준 위치 | 현재 위치 |
| 권한 차단, denied | 위치 없음 화면 | 없음 | 없음 | 서울시청 | 위치를 설정해 주세요 |
| 조회 실패, failed | 위치 없음 화면 | 없음 | 없음 | 서울시청 | 위치를 설정해 주세요 |
- 조회 시각: 조회 완료에서만 표시
- 타이틀, 탭, 필터, 반경: 모든 상태에서 출력과 조작 가능

위치 없음 화면, Empty
| 항목 | 값 |
| --- | --- |
| title | 현재 위치를 확인할 수 없습니다. |
| message | 위치 권한을 허용하거나\n주소를 검색해 주세요. |
| button | label 주소 검색, icon search-status, motion true |
- icon 없음

위치 권한 안내 팝업, Alert
| 항목 | 값 |
| --- | --- |
| title | 위치 권한이 꺼져 있습니다. |
| description | 브라우저 설정에서 위치 권한을 허용하거나\n주소를 검색해 위치를 정해 주세요. |
| confirmLabel | 주소 검색 |
| closeLabel | 기본값 |
- 열림: 권한 차단 결과를 받을 때, 조회 실패에서는 열지 않음
- 닫힘: 닫기, 주소 검색, 딤 클릭, Esc, 닫은 뒤 위치 없음 화면 표시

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
| 필터 | 선택한 브랜드 중 하나에 해당 | types에 선택한 충전 타입이 하나 이상 포함 |
| 필터 선택 없음 | 전체 | 전체 |
| 정렬 | 최저가순, 가격이 같으면 가까운 순 | 가까운 순 |
| 카드와 마커의 value | price | power |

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
| 위치 조회 중 | 스켈레톤 | 표시 없음 | 표시 없음 |
| 탭과 기준 위치의 데이터를 처음 불러오는 중 | 스켈레톤 | 표시 없음 | 표시 없음 |
| 새로고침 클릭 후 불러오는 중 | 스켈레톤 | 표시 없음 | 이전 조회 시각 |
| 1시간 단위 자동 갱신 중 | 이전 목록 유지 | 이전 마커 유지 | 이전 조회 시각 |
| 불러오기 완료 | 새 목록 | 새 마커 | 새 조회 시각 |
| 1시간 안에 불러온 탭, 기준 위치로 변경 | 스켈레톤 없이 목록 | 표시 | 해당 결과의 조회 시각 |

- 로딩 여부: 선택한 탭의 조회 결과가 없거나, 선택한 탭이 새로고침 중이고 조회가 진행 중이면 true, 권한 차단과 조회 실패에서는 false, ListPanel의 loading에 전달
- 불러오기 완료 후 목록: Skeleton의 전환이 끝난 뒤 새 목록만 표시, skeleton.md 기준
- 내 위치: 목록 로딩과 관계없이 표시
- 반경, 필터 변경: 조회 없음, 불러온 목록에서 표시 조건으로 계산
- 빈 화면: 로딩 중 출력 없음

새로고침
- 대상: 선택한 탭의 목록만 조회, 내 위치가 없으면 목록 대신 위치 다시 조회
- refreshing: 클릭한 탭의 값을 true로 변경, 조회가 끝나면 같은 탭의 값을 false로 변경
- 불러오는 중 다시 클릭: refetch의 cancelRefetch false로 진행 중인 요청 결과 사용, https://tanstack.com/query/latest/docs/framework/react/reference/interfaces/RefetchOptions
- 유지: 탭, 반경, 필터, 바텀 시트 높이, 지도 위치와 확대 레벨
- 선택한 항목: 새 결과에 같은 id가 있으면 선택 유지, 없으면 선택 표시 없음, 자동 갱신도 같은 기준 적용
- 선택 계산: 렌더링 중 현재 결과에 selectedId와 같은 id가 있을 때만 ListPanel과 Map에 전달

## 지도 확대 레벨
| 반경 | 1023 이하, level | 1024 이상, pcLevel |
| --- | --- | --- |
| 1km | 6 | 5 |
| 2km | 7 | 6 |
| 3km | 7 | 6 |
- 위치: NearFuel.tsx의 MAP_LEVELS, 주유소와 충전소 공통, Map의 level과 pcLevel에 전달
- 반경 변경: Map ref의 moveToCenter에 반경별 확대 레벨을 전달해 확대 레벨 변경 후 기준 위치를 보이는 영역 가운데에 표시, 확대 레벨이 같은 반경으로 바꿔도 실행
- 내 위치가 없을 때 반경 변경: 선택한 반경과 확대 레벨만 변경
- 탭 전환, 필터 변경: 지도 위치와 확대 레벨 유지

## 동작
- 탭 전환: ListPanel의 onTargetChange에서 target 변경, ListPanel, PageTitle, 마커에 같은 target 전달
- 선택: selectedId 하나를 ListPanel과 Map에 전달, 카드와 마커 중 어느 쪽을 눌러도 같은 id 선택
- 선택한 항목을 다시 누르면 선택 해제, 해제 시 지도와 목록 이동 없음
- 바텀 시트: onHeightChange 값을 Map의 panelHeight, panelDragging에 전달
- PC: Map의 panelWidth에 LIST_PANEL_WIDTH 전달, 패널을 접어도 같은 값 유지
- 현재 위치로 이동: 기준 위치를 최신 내 위치로 변경, 지도는 Map의 center 변경으로 이동
- 기준 위치와 최신 내 위치가 같을 때 현재 위치로 이동: Map ref의 moveToCenter 실행
- 내 위치가 없을 때 현재 위치로 이동: 위치 다시 조회
- 마커를 가리는 요소: 주소 버튼 div.address, 현재 위치로 이동 버튼 div.location, PC 여닫기 버튼 button.toggle
- 마커를 가리는 요소 전달: div.address와 ListPanel ref의 getCovers 결과를 합쳐 Map의 getCovers에 전달

## 스타일
| 대상 | 값 |
| --- | --- |
| nearfuel | position relative, mx.flex 세로 배치, mx.viewport-height(min-height) |
| map-area | position relative, mx.flex 세로 배치, 남은 높이 채움 |
| address | position absolute, 위 12, 왼쪽 --nearfuel-address-left, 가로 이동 --nearfuel-address-offset-x, 너비 max-content, 최대 너비 100% - --nearfuel-panel-width - --nearfuel-padding-x * 2 |

화면별 값
| 변수 | 기본 | 360 미만 | 768 이상 | 1024 이상 |
| --- | --- | --- | --- | --- |
| --nearfuel-padding-x | v.$screen-padding-x mobile | 기본과 동일 | v.$screen-padding-x tablet | v.$screen-padding-x pc |
| --nearfuel-panel-width | 0 | 기본과 동일 | 기본과 동일 | 목록 패널 너비 |
| --nearfuel-address-left | 50% + --nearfuel-panel-width의 절반 | --nearfuel-padding-x | 기본과 동일 | 기본과 동일 |
| --nearfuel-address-offset-x | -50% | 0 | 기본과 동일 | 기본과 동일 |

- 화면 구분: mx.mobile-min, mx.tablet, mx.pc
- 목록 패널 너비: v.$near-width list-panel과 src/constants/list-panel.ts의 LIST_PANEL_WIDTH
- address 표시 순서: 마크업 순서로 지도 위에 표시, z-index 지정 없음
- address 너비: 버튼 너비만 차지해 버튼 양옆의 지도 드래그 가능

## 접근성
- main: 페이지에 하나만 출력
- h1: 화면에 표시하지 않는 페이지 제목, gas "내 주변 주유소", ev "내 주변 충전소"
- Tab 순서: 반경, 목록 패널, 지도 마커, 주소 버튼
- 카드와 마커의 선택 상태: 같은 id의 aria-pressed를 함께 변경
- 주소 버튼: CapsuleButton address의 aria-label에 "{주소 버튼 글자}, 위치 검색" 전달, 글자는 위치 조회 상태별 화면 표 기준
- 위치 권한 안내 팝업: 포커스 이동과 복귀는 alert.md 기준, 페이지를 열 때 표시된 팝업은 닫은 뒤 포커스를 복귀할 요소 없음

## 스토리
- title "Pages/NearFuel", layout fullscreen
- 화면 너비: Storybook viewport
- QueryClient: 스토리를 표시할 때마다 새로 생성, 내 위치의 주유소와 전기 탭 조회 결과를 미리 지정, fetchedAt 2026-12-25T09:05:00+09:00
- Loading의 QueryClient: 주유소와 전기 탭의 끝나지 않는 조회를 미리 시작
- 위치 조회: beforeEach에서 navigator.geolocation의 watchPosition을 대체해 실제 권한 요청 없음, 스토리가 끝나면 원래 값으로 복원
- 내 위치: lat 37.4852, lng 126.9014, LocationDenied와 NoLocation은 권한 차단

| 스토리 | 내용 |
| --- | --- |
| Default | 모바일 390×844 |
| Pc | PC 1440×900 |
| Loading | 모바일 390×844, 주유소 탭, 로딩 상태 유지 |
| RadiusSelect | 모바일 390×844, 반경 목록 열림 |
| BrandFilter | 모바일 390×844, S-OIL 선택, 주유소 2개 |
| NoResult | 모바일 390×844, 반경 1km, 현대오일뱅크 선택, 빈 화면 |
| Ev | 모바일 390×844, 전기 탭, 충전소 7개 |
| EvTypeFilter | 모바일 390×844, 전기 탭, DC콤보 선택, 충전소 4개 |
| EvNoResult | 모바일 390×844, 전기 탭, 반경 1km, AC완속 선택, 빈 화면 |
| LocationDenied | 모바일 390×844, 권한 차단, 팝업 열림 |
| NoLocation | 모바일 390×844, 권한 차단, 팝업을 닫은 뒤 위치 없음 화면 |
- Default, Pc, Loading, LocationDenied를 제외한 스토리: play 함수로 화면을 조작해 상태 표시

## 미정
- PC 패널을 접었을 때 주소 버튼 위치와 panelWidth
- 지도 불러오기 실패 화면
- 목록 조회 실패 화면
- 주소 버튼 글자 "현재 위치"와 aria-label "현재 위치, 위치 검색", 주소 검색 작업에서 변경
- 위치 없음 화면과 위치 권한 안내 팝업의 주소 검색 버튼 동작, 주소 검색 작업에서 변경
- 실제 데이터를 연결한 뒤 확대 레벨 표 값 재확인
