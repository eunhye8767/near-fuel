# StationItem

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2ActLogo, V2Ev의 목록 카드
- 파일: src/components/station-item/StationItem.tsx, StationItem.module.scss, StationItem.stories.tsx, StationItem.stories.module.scss
- 사용 컴포넌트: TileButton
- layer: components

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| target | 'gas', 'ev' | 필수 | gas 주유소, ev 충전소 |
| name | string | 필수 | 주유소, 충전소 이름 |
| distance | number | 없음 | 거리, km 단위, 내 위치를 모르면 전달하지 않음 |
| address | string | 없음 | 주소, 주소를 모르면 전달하지 않음 |
| value | number | 필수 | gas는 가격, ev는 최대 출력 |
| href | string | 필수 | 카카오맵 길찾기 주소 |
| selected | boolean | false | 선택 상태 |
| onSelect | () => void | 필수 | 카드 클릭 시 실행 |
| loading | boolean | false | 스켈레톤 노출, true이면 className 외의 값은 전달하지 않아도 됨 |
| className | string | 없음 | 최상위 추가 클래스 |

표시 형식
| 대상 | 형식 | 예 |
| --- | --- | --- |
| distance | 소수 첫째 자리까지, 뒤에 km | 0.5km |
| value, target gas | 천 단위 쉼표, 뒤에 원/ℓ | 1,650원/ℓ |
| value, target ev | 천 단위 쉼표, 앞에 최대, 뒤에 kW | 최대 100kW |
- distance가 undefined이면 span.distance 출력 없음, 0은 0.0km로 출력
- address가 없으면 span.address 출력 없음
- distance와 address가 모두 없으면 span.location 출력 없음

## 구조
```
div.stationitem
├ button.select-button type="button" aria-pressed
│ ├ span.name
│ ├ span.location
│ │ ├ span.distance
│ │ └ span.address
│ │   └ span.text
│ └ span.value
└ TileButton
```
- 선택 상태: 최상위 div에 is-selected 클래스, button에 aria-pressed="true"
- is-selectable 클래스: 선택 여부와 관계없이 button.select-button에 출력, loading에는 출력 없음
- TileButton: as="a", href, target="_blank", aria-label "{name} 길찾기", 글자 "길찾기"
- 거리와 주소 사이 구분 점: .address의 ::before, 거리가 없으면 .address가 첫 span이 되어 출력 없음
- 누르는 영역: .select-button의 ::after, 카드 전체, 글자와 길찾기 버튼 뒤에 배치
- li와 카드 사이 간격: 사용하는 목록에서 작성

loading true
```
div.stationitem aria-hidden="true"
├ span.select-button
│ ├ span.name.skeleton
│ ├ span.text.skeleton
│ └ span.value.skeleton
└ TileButton.skeleton as="a" data-shape="box"
```
- skeleton: global.scss의 전역 클래스, 막대는 선택 버튼 너비 전체
- TileButton: href 전달 없음, 글자 "길찾기"

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 카드 | 가로 배치, 세로 가운데, 간격 12, 여백 상하좌우 16, 배경 white, 테두리 1px gray 10, inset 테두리 0, 모서리 radius l 12 |
| 카드 전환 | 테두리, inset 테두리 0.2초 |
| .select-button::after | 카드 전체 크기, 배경 transparent, 모서리 radius l 12, 배경 전환 0.2초 |
| 선택 버튼 | 세로 배치, 간격 2, 남은 너비 채움, 최소 너비 0, 글자 왼쪽 정렬, 모서리 radius l 12 |
| 이름 | body xxl 22 500, 줄 높이 1.2, 글자색 body 기본값 gray 90, 1줄 말줄임 |
| 위치 | 가로 배치, 세로 가운데 |
| 거리 | body m 16 400, 줄 높이 1.2, gray 70, 줄어들지 않음 |
| 주소 | 가로 배치, 세로 가운데, 최소 너비 0 |
| 구분 점 | mx.separator-dot, 크기 2, 좌우 여백 4, gray 70, 모서리 radius full, 줄어들지 않음 |
| 주소 글자 | body m 16 400, 줄 높이 1.2, gray 70, 1줄 말줄임 |
| 가격, 출력 | body xxl 22 700, 줄 높이 1.2, 글자색 body 기본값 gray 90, 위 여백 4 |
| 길찾기 버튼 | 크기와 색은 TileButton 값 |
| 포커스 링 | 선택 버튼 2px blue 70, 간격 6px |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| is-selectable, 선택 버튼 hover | .select-button::after | 배경 gray 90 투명도 2% |
| is-selectable, 선택 버튼 active | .select-button::after | 배경 gray 90 투명도 4% |
| 선택됨, is-selected | 카드 | 테두리 blue 70, inset 테두리 1px blue 70 |
- 선택된 카드의 hover와 active 배경: 선택되지 않은 카드와 같은 값
- loading은 hover와 active에서 값 변화 없음
- 선택 전환 시 카드 크기 변화 없음
- 길찾기 버튼 hover와 active: 카드 배경 변화 없음

## 동작과 접근성
- 선택 버튼 클릭: 선택 여부와 관계없이 onSelect 실행, 선택 해제는 사용하는 화면에서 처리
- 길찾기 클릭: 새 창으로 이동, onSelect 실행 없음
- 선택 버튼: button type="button", aria-pressed로 선택 상태 전달
- 길찾기: aria-label "{name} 길찾기 새 창 열림" 출력
- loading: 카드 전체 aria-hidden="true"로 낭독 제외, 포커스되는 요소 없음
- 카드 hover: hover 가능한 정밀 포인터 기기에서만 적용

## 스토리
- title "Components/StationItem", layout centered
- 너비 360 래퍼 안에 출력, 카드 클릭 시 Controls의 selected를 반대 값으로 변경
- Controls: target inline-radio, loading

| 스토리 | 내용 |
| --- | --- |
| Default | target gas, name "한빛주유소", distance 0.5, address "서울 구로구 디지털로 127", value 1650, href "https://map.kakao.com/", selected false, loading false |
| Ellipsis | name "한빛에너지 직영 디지털대로 셀프주유소", address "서울특별시 구로구 디지털로34길 127 한빛빌딩" |
| NoDistance | distance undefined |
| NoAddress | address undefined |
