# MapMarker

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2ActLogo, V2Ev, V2EvSelect의 지도 말풍선 마커
- 파일: src/components/map-marker/MapMarker.tsx, MapMarker.module.scss, MapMarker.stories.tsx, MapMarker.stories.module.scss
- 사용 컴포넌트: SvgIcon
- layer: ui
- 상표, 충전 타입에 따른 icon과 logo 선택: 사용하는 화면에서 작성
- 카카오맵 연동, 선택 마커를 맨 위에 표시하는 처리: 지도 작업에서 작성

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| target | 'gas', 'ev' | 필수 | gas 주유소, ev 충전소 |
| name | string | 필수 | 주유소, 충전소 이름 |
| value | number | 필수 | gas 가격, ev 최대 출력 |
| icon | string | icon, logo 중 하나 필수 | icon 폴더 파일명 |
| logo | string | icon, logo 중 하나 필수 | logo 폴더 파일명 |
| selected | boolean | false | 선택 상태 |
| onSelect | () => void | 필수 | 마커 클릭 시 실행 |
- icon과 logo 타입: FilterChipItem과 같은 방식으로 둘 중 하나만 전달

표시 형식
| target | 말풍선 글자 | aria-label |
| --- | --- | --- |
| gas | 1,650 | {name} 1,650 원 |
| ev | 100kW | {name} 최대 100kW |
- 숫자는 천 단위 쉼표

## 구조
```
div.mapmarker
├ button.bubble type="button" aria-pressed aria-label
│ ├ 말풍선 글자
│ └ svg.tail aria-hidden="true"
└ span.symbol aria-hidden="true"
  └ SvgIcon.icon
```
- 선택 상태: 최상위 div에 is-selected 클래스, button에 aria-pressed="true"
- 누르는 영역: .bubble의 ::after, 말풍선과 .symbol을 모두 덮음

tail
```svg
<svg viewBox="0 0 20 12">
  <path d="M1 0L7.6 9Q10 12 12.4 9L19 0" />
</svg>
```
- 채움: 말풍선 배경색
- 선: 말풍선 테두리색, 너비 2, 선 연결 round, 위쪽 선 없음

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 최상위 | 세로 배치, 가로 가운데, 간격 12 |
| .bubble | 기준 위치 relative, 너비 max-content, 최소 높이 32, 가로세로 가운데, 여백 위 2 좌우 10 아래 0, 테두리 2px, 모서리 radius xl 16, 글자 body m 16 700 |
| .bubble::after | 누르는 영역, 말풍선과 .symbol을 모두 덮음, 배경 없음 |
| .tail | 너비 20, 높이 12, 말풍선 아래 가로 가운데, 말풍선 아래 테두리와 이어짐, overflow visible |
| .symbol | 28x28, 가로세로 가운데, 배경 white, 테두리 1px $marker logo-border gray 30, 모서리 radius full |
| .icon | 크기 20, 글자색 $marker text gray 80, 로고는 원래 색 |
| 전환 | .bubble 배경, 테두리, 글자색과 .tail 채움, 선 색 0.2초 |
| 포커스 링 | .bubble에 mx.focus-ring 기본값 |

상태별 값
| 이름 | default | selected |
| --- | --- | --- |
| 배경 | $marker background gray 30 | $marker selected-background white |
| 테두리 | $marker border white | $marker selected-border blue 70 |
| 글자 | $marker text gray 80 | $marker selected-text blue 70 |
- hover와 active 값 변화 없음
- 선택 전환 시 크기 변화 없음

## 동작과 접근성
- 말풍선과 .symbol 클릭: onSelect 실행
- button type="button", aria-pressed로 선택 상태 전달, aria-label로 이름과 값 전달
- 말풍선 글자는 aria-label로 대체, .tail과 .symbol은 aria-hidden="true"로 낭독 제외

## 스토리
- title "Components/MapMarker", layout centered
- MapMarker.stories.module.scss의 래퍼 안에 출력, 배경 gray 20, 여백 40
- 마커 클릭 시 Controls의 selected를 true로 변경
- Controls: target inline-radio, value, selected

| 스토리 | 내용 |
| --- | --- |
| Default | target gas, name "한빛주유소", value 1650, logo "s-oil", selected false |
| Icon | target gas, name "한빛주유소", value 1650, icon "gas-station-line" |
| Ev | target ev, name "한빛충전소", value 100, icon "ev-dc-combo-line" |
| EvMulti | target ev, name "한빛충전소", value 100, icon "ev-multi-line" |
