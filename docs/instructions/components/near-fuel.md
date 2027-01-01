# NearFuel

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2Pc
- 파일: src/components/near-fuel/NearFuel.tsx, NearFuel.module.scss, NearFuel.stories.tsx
- 페이지: src/app/(projects)/near-fuel/page.tsx, 서버 컴포넌트, metadata 선언, NearFuel 출력
- 데이터: src/data/mock-stations.json, src/constants/brand.ts, src/constants/list-panel.ts
- 사용 컴포넌트: ListPanel, PageTitle, Map, CapsuleButton
- layer: 화면 스타일이므로 layer 밖에 작성
- 범위: 주유소 탭 기본 화면, 마커와 카드 선택 연동, 바텀 시트 높이와 지도 연동, 현재 위치로 이동, 반경과 필터의 선택 표시
- 범위 제외: 전기 탭 전환, 반경과 필터에 따른 목록 변경, 새로고침, 로딩, 빈 화면, 실제 위치, 주소 버튼의 검색 팝업, 이 위치에서 다시 찾기, 실제 데이터 요청, 지도 불러오기 실패 화면
- 범위 제외 항목의 필수 콜백은 빈 함수, empty는 null 전달

## 구조
```
main.nearfuel
├ h1.sr-only
├ ListPanel
└ div.map-area
  ├ Map
  └ div.address
    └ CapsuleButton variant address
```
- ListPanel title: PageTitle area "my", target "gas"
- ListPanel 위치: main 바로 아래, useSheetDrag가 부모 요소 높이를 기준으로 사용

## 데이터
| 이름 | 위치 | 내용 |
| --- | --- | --- |
| BRANDS | src/constants/brand.ts | 상표 목록, FilterChipItem[], 시안 칩 순서 |
| mock-stations.json | src/data | Mock 주유소 7개, 가격 오름차순 |
| LIST_PANEL_WIDTH | src/constants/list-panel.ts | 목록 패널 너비 420, Map의 panelWidth에 전달 |

- 주유소 항목: id, name, brand, price, distance, address, lat, lng
- 목록과 마커: mock-stations.json 하나에서 생성, 같은 id 사용
- 마커 아이콘: brand와 value가 같은 BRANDS 항목의 icon 또는 logo, 일치하는 항목이 없으면 icon gas-station-line
- 길찾기 href: https://map.kakao.com/link/to/{이름},{lat},{lng}, 이름은 encodeURIComponent 적용, https://apis.map.kakao.com/web/guide/#routeurl

고정 값
| 대상 | 값 |
| --- | --- |
| 기준 위치, 내 위치 | lat 37.4852, lng 126.9014 |
| 주소 버튼 글자 | 서울 구로구 구로동 |
| fetchedAt | 2026-12-25T09:05:00+09:00 |

## 동작
- 처음 상태: 반경 '3', 필터 선택 없음, 선택한 주유소 없음
- 선택: selectedId 하나를 ListPanel과 Map에 전달, 카드와 마커 중 어느 쪽을 눌러도 같은 id 선택
- 선택한 항목을 다시 누르면 선택 해제, 해제 시 지도와 목록 이동 없음
- 반경, 필터: 선택 표시만 변경
- 바텀 시트: onHeightChange 값을 Map의 panelHeight, panelDragging에 전달
- PC: Map의 panelWidth에 LIST_PANEL_WIDTH 전달, 패널을 접어도 같은 값 유지
- 현재 위치로 이동: Map ref의 moveToCenter 실행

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
- h1: 화면에 표시하지 않는 페이지 제목
- Tab 순서: 반경, 목록 패널, 지도 마커, 주소 버튼
- 카드와 마커의 선택 상태: 같은 id의 aria-pressed를 함께 변경
- 주소 버튼: CapsuleButton address의 aria-label로 현재 기준 위치 전달

## 스토리
- title "Pages/NearFuel", layout fullscreen
- 화면 너비: Storybook viewport

| 스토리 | 내용 |
| --- | --- |
| Default | 모바일 390×844 |
| Pc | PC 1440×900 |

## 미정
- PC 패널을 접었을 때 주소 버튼 위치와 panelWidth
- 지도 불러오기 실패 화면
- 길찾기 출발지
- 실제 데이터 기준 확대 레벨
