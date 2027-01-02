# Map

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2GasSheetMin, V2Ev, V2EvSelect, V2Pc의 지도 영역
- 카카오맵 문서: https://apis.map.kakao.com/web/documentation/
- 파일: src/components/map/Map.tsx, MapOverlay.tsx, Map.module.scss, Map.stories.tsx, Map.stories.module.scss
- 타입: src/types/kakao.d.ts, 사용하는 카카오맵 API만 선언
- 사용 컴포넌트: MapMarker, MyLocation
- layer: components
- 카카오 로고와 저작권 표시: CSS로 위치, 크기, 모양 변경 금지, 가리거나 숨기기 금지

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| center | { lat; lng } | 필수 | 기준 위치 |
| level | number | 5 | 확대 레벨 |
| pcLevel | number | level 값 | 1024 이상에서 level 대신 사용하는 확대 레벨 |
| markers | MapItem[] | 필수 | 주유소, 충전소 마커 목록 |
| selectedId | string | 없음 | 선택한 마커 id |
| onSelect | (id: string) => void | 필수 | 마커 클릭 시 실행 |
| myLocation | { lat; lng; heading? } | 없음 | 내 위치, 없으면 출력 없음 |
| panelHeight | number | 0 | 바텀 시트 높이 px, 767 이하에만 적용 |
| panelDragging | boolean | false | 바텀 시트 드래그 여부 |
| panelWidth | number | 0 | 지도를 가리는 왼쪽 패널 너비 px, 접힘이면 0, 768 이상에만 적용 |
| moved | boolean | false | 사용자가 기준 위치에서 지도를 옮긴 상태 여부, true이면 패널을 펼칠 때 지도 이동 없음 |
| getCovers | () => (HTMLElement \| null)[] | 없음 | 지도 위에 겹쳐 표시하는 요소 목록 반환 |
| onMove | (center: { lat; lng }) => void | 없음 | 사용자 드래그 이동 후 실행 |
| onError | () => void | 없음 | 카카오맵 불러오기 실패 시 실행 |
| ref | Ref<MapHandle> | 없음 | 지도 제어 |

- MapItem: MapMarker.tsx에서 export한 MapMarkerItem과 id, lat, lng, Map.tsx에서 export
- MapHandle moveToCenter(nextLevel?): center를 보이는 영역 가운데로 이동, center가 같은 값이어도 다시 이동
- nextLevel: { level; pcLevel? }, 전달하면 현재 화면에 맞는 확대 레벨로 변경한 뒤 이동
- MapHandle getCenter(): 호출 시점의 보이는 영역 가운데 좌표 { lat; lng } 반환, 지도를 불러오기 전이면 undefined 반환
- ref: React 19 prop으로 전달, useImperativeHandle로 연결

## 카카오맵 불러오기
- next/script Script, strategy afterInteractive
- src: https://dapi.kakao.com/v2/maps/sdk.js, appkey는 process.env.NEXT_PUBLIC_KAKAO_MAP_KEY, autoload=false
- onLoad와 onReady에서 kakao.maps.load 실행, 한 번 마운트된 동안 한 번만 실행
- kakao.maps.load 콜백: SDK 불러오기 완료 state만 변경
- 지도 생성: SDK 불러오기 완료 후 .canvas ResizeObserver의 첫 실행 다음 프레임에 requestAnimationFrame으로 생성, center, level, pcLevel, panelHeight, panelWidth, isLeftPanel, isPcLevel은 생성 시점의 최신 값 사용
- 생성 예약: 생성 전에 ResizeObserver가 다시 실행되어도 한 번만 예약, useEffect 정리 함수에서 취소
- 크기 비교 기준: 지도를 생성하는 시점의 .canvas 크기
- 지도 생성, .canvas 크기 변경 처리, 언마운트 시 .canvas 비우기: 같은 useEffect에서 처리
- 불러오기 실패: Script onError에서 onError 실행
- 재마운트: next/script가 불러오기 실패 후 두 번째 마운트에서는 onLoad, 이후 마운트에서는 onReady를 실행하므로 kakao 객체가 없으면 onError 실행

## 구조
```
div.map
├ Script
└ div.canvas, 카카오맵 컨테이너
  └ CustomOverlay
    └ div.overlay, MapOverlay에서 생성
      └ div.marker 또는 div.location
        └ MapMarker 또는 MyLocation
```
- .canvas 안에 React children 출력 없음
- MapOverlay: 요소 하나를 만들어 CustomOverlay content로 전달, children은 createPortal로 출력
- MapOverlay: 좌표와 표시 순서 변경 시 setPosition, setZIndex 실행, 언마운트 시 setMap(null) 실행
- CustomOverlay: clickable false, 마커와 내 위치 위의 입력을 지도에 전달, https://apis.map.kakao.com/web/documentation/#CustomOverlay
- JS Map 객체: 컴포넌트 이름과 겹쳐 globalThis.Map 사용
- 최상위 인라인 style: 바텀 시트 높이 변경 종료 후 --map-panel-height에 px 값 출력

## 스타일
| 대상 | 값 |
| --- | --- |
| .map | position relative, flex 1 1 0, 최소 높이 0, isolation isolate, overflow hidden, 배경 gray 10 |
| .canvas | position absolute, 위 0, 오른쪽 0, 왼쪽 0, 아래 --map-panel-height 기본 0, 768 이상 아래 0 |
| .overlay | position relative, 크기 0 |
| .marker | position absolute, 너비 max-content, 가로 가운데와 MapMarker 아래 원 가운데를 좌표에 맞춤, 아래 값은 .symbol 크기 28의 절반 |
| .location | position absolute, MyLocation 가운데를 좌표에 맞춤 |
- .canvas 아래 값 전환 없음
- global.scss의 img max-width 100%, height auto: 지도 타일과 카카오 로고 img의 표시 크기가 카카오맵이 지정한 크기와 같아 .canvas img 스타일 없음

## 지도 영역
모바일 배치, 767 이하
- 바텀 시트 정지 상태: .canvas 아래를 바텀 시트 위에 맞춤, 로고는 카카오 기본 위치인 왼쪽 아래
- panelDragging true: .canvas 전체 높이
- panelHeight 변경: .canvas 전체 높이 표시, 마지막 변경 0.3초 후 바텀 시트 위에 맞춤, 0.3초는 ListPanel 높이 전환 시간
- 바텀 시트 이동 중 지도 아래 빈 영역 표시 없음

PC 배치, 768 이상
- .canvas 항상 전체, 패널은 지도 위에 겹침
- 패널 여닫기에 따른 지도 크기 변경 없음
- 저작권 표시 위치: setCopyrightPosition, 768 이상 BOTTOMRIGHT, 767 이하 BOTTOMLEFT

화면 기준
| 이름 | 기준 | 적용 |
| --- | --- | --- |
| isLeftPanel | 768 이상 | 보이는 영역, panelWidth와 panelHeight, 저작권 표시 위치, 바텀 시트 드래그 시 재정렬 종료 |
| isPcLevel | 1024 이상 | level과 pcLevel 선택 |
- 확인: matchMedia, change 이벤트로 갱신

크기 변경
- .canvas ResizeObserver에서 relayout 실행
- 높이 변경: relayout만 실행, 카카오맵 relayout이 위쪽 기준 위치 유지
- 너비 변경: 카카오맵 relayout이 왼쪽 기준 위치를 유지하므로 relayout 후 moveBy로 지도 내용을 가로로 (변경 후 너비 - 변경 전 너비) / 2만큼 애니메이션 없이 이동, 지도 가로 가운데 좌표 유지
- 너비와 높이 함께 변경: 가로는 너비 변경 기준, 세로는 위쪽 기준 위치 유지
- moveBy 가운데 px: .canvas의 clientWidth / 2, clientHeight / 2

## 지도 이동
- 보이는 영역: .map에서 패널에 가려진 부분을 뺀 영역, 767 이하는 아래 panelHeight, 768 이상은 왼쪽 panelWidth

| 시점 | 동작 |
| --- | --- |
| 처음 표시, 지도 재생성 | center를 보이는 영역 가운데에 애니메이션 없이 표시, selectedId와 같은 id의 마커가 markers에 있으면 그 마커 좌표를 보이는 영역 가로 가운데와 마커 세로 위치에 표시 |
| panelHeight 처음 받음 | 사용자가 지도를 이동하지 않았으면 처음 표시와 같은 기준으로 애니메이션 없이 가운데 재정렬 |
| center lat, lng 변경과 moveToCenter | center를 보이는 영역 가운데로 이동 |
| nextLevel을 전달한 moveToCenter | setLevel 실행 후 center를 보이는 영역 가운데에 애니메이션 없이 표시, 지도의 현재 레벨과 같으면 center 이동만 실행 |
| level, pcLevel 변경 | 현재 화면의 확대 레벨로 변경, 보이는 영역 가운데 좌표를 anchor로 setLevel, 지도의 현재 레벨과 같으면 실행 안 함 |
| 768 기준 화면 변경 | 처음 표시와 같은 기준으로 애니메이션 없이 가운데 재정렬, 확대 레벨 유지, .canvas 크기와 panelHeight가 바뀔 때마다 다시 실행, 마지막 isLeftPanel, isPcLevel, panelHeight 변경 0.3초 후나 지도, 바텀 시트 드래그 시 종료 |
| 1024 기준 화면 변경 | 현재 화면의 확대 레벨로 변경한 뒤 768 기준 화면 변경과 같은 가운데 재정렬 |
| selectedId 변경 | 말풍선과 원이 보이는 영역 안에 모두 있고 getCovers 요소와 겹치지 않으면 이동 없음, 벗어나거나 겹치면 마커 좌표를 보이는 영역 가로 가운데와 마커 세로 위치로 이동 |
| 마커 키보드 포커스 | selectedId 변경과 같은 기준 |
| 바텀 시트 높이 변경 | 이동 없음 |
| panelWidth 감소, 패널을 접을 때 | 이동 없음, 이후 이동은 변경된 보이는 영역 기준 |
| panelWidth 증가, 패널을 펼칠 때 | center가 펼친 패널에 가려지고 moved가 false이면 center를 변경된 보이는 영역 가운데로 이동, 그 외 이동 없음 |
- center가 패널에 가려짐: center 좌표의 화면 위치가 panelWidth 안에 있고 지도 높이를 벗어나지 않은 상태, containerPointFromCoords로 계산
- 드래그 후 idle 전에 패널을 펼칠 때: isDraggedRef가 true이므로 moved와 같은 기준 적용
- getCovers 요소 위치: 마커가 보이는지 확인할 때와 마커로 이동할 때 getBoundingClientRect로 계산, null인 요소와 너비나 높이가 0인 요소는 제외
- 마커 세로 위치: 보이는 영역 세로 가운데, 아래 기준 요소가 있으면 기준 요소 아래쪽 + 간격 8 + 58과 비교해 큰 값, 보이는 영역 아래쪽 - 14를 넘지 않음
- 마커 세로 위치의 기준 요소: getCovers 요소 중 가로 범위가 보이는 영역 가로 가운데를 포함하고 아래쪽이 보이는 영역 세로 가운데보다 위에 있는 요소, 여러 개면 아래쪽 값이 가장 큰 요소
- MARKER_TOP 58: 마커 좌표에서 말풍선 위쪽까지 높이, MapMarker 말풍선 높이 32 + 간격 12 + 원 높이 28의 절반
- MARKER_BOTTOM 14: 마커 좌표에서 원 아래쪽까지 높이, MapMarker 원 높이 28의 절반
- MARKER_TOP, MARKER_BOTTOM: MapMarker.module.scss의 말풍선 높이, tail-height, symbol-size 변경 시 함께 수정
- 이동: panTo, 동작 줄이기 설정 시 setCenter
- 확대 레벨 변경과 이동을 함께 실행: setLevel이 진행 중인 panTo를 중단하므로 setLevel 다음에 setCenter 실행
- 이동 거리: 화면 밖 마커 요소는 카카오맵이 DOM에서 제거하므로 요소 위치가 아닌 좌표로 계산, containerPointFromCoords 사용
- center 객체만 새로 만들고 값이 같으면 이동 없음
- 화면 밖 마커에 포커스되어도 .map, .canvas 스크롤 위치 0 유지
- onMove: dragstart 후 첫 idle에서 실행, 보이는 영역 가운데 좌표 전달
- 기준 위치 이동, 마커 위치로 이동, 확대 레벨 변경을 코드로 실행할 때 isDraggedRef를 false로 변경, onMove는 사용자 드래그 이동에서만 실행

## 마커 위 지도 조작
- 대상: 마커, 내 위치
- 마우스 드래그, 한 손가락 이동, 두 손가락 확대와 축소, 마우스 휠: 빈 지도와 같은 동작
- 마커에서 시작한 드래그: onMove 실행

| 입력 | 마커 선택 |
| --- | --- |
| 움직이지 않고 누름 | onSelect 실행 |
| 지도를 드래그한 뒤 놓음 | 실행 없음 |
| Enter, Space | 드래그한 직후에도 onSelect 실행 |
- 드래그 여부: isMarkerDraggedRef, 마커의 pointerdown에서 false, 지도의 dragstart에서 true로 변경
- isDraggedRef: onMove 실행 여부에 사용하므로 드래그 뒤 선택 방지에 사용하지 않음
- 선택 방지: div.marker의 onClickCapture에서 드래그한 뒤 발생한 click의 전달 중단
- 키보드 구분: 키보드로 발생한 click은 event.detail이 0

## 표시 순서
- 내 위치가 가장 아래, 남쪽 마커일수록 위, 선택 마커가 맨 위
- CustomOverlay zIndex로 전달, 선택 변경 시 요소 재생성 없음

## 정리
- 언마운트 시 카카오맵 이벤트, matchMedia, ResizeObserver, 타이머 해제
- 언마운트 시 .canvas 내용 삭제
- Strict Mode에서 지도와 마커 중복 생성 없음

## 동작과 접근성
- 마커: MapMarker button, Tab 이동, Enter와 Space로 선택
- 내 위치: MyLocation role="img"와 aria-label 사용
- 마커 포커스 링: 지도 영역과 패널에 가려지지 않음
- 지도 정보: ListPanel 목록으로 같은 정보 제공

## 미정
- 카카오맵 불러오기 실패 화면

## 스토리
- title "Components/Map", layout centered, 실제 카카오맵 사용
- 래퍼: ListPanel 스토리와 같은 값
- 화면 너비: Storybook viewport, 모바일 390×844, PC 1440×900
- 마커 선택과 Controls selectedId 연동
- center: lat 37.4852, lng 126.9014, myLocation 같은 좌표
- 마커: 주유소 7개, 충전소 7개, 반경 3km 안의 서로 다른 좌표, 이름과 값은 ListPanel 스토리와 같음

| 스토리 | 내용 |
| --- | --- |
| Default | 주유소, 지도만 출력 |
| Ev | 충전소, 지도만 출력 |
| Panel | ListPanel과 함께 출력, 모바일 |
| Pc | ListPanel과 함께 출력, PC, panelWidth 420 |
- Panel, Pc: ListPanel을 Map보다 먼저 작성, onHeightChange 값을 panelHeight와 panelDragging에 전달, 카드와 마커 선택 연동, onLocate에서 moveToCenter 실행
