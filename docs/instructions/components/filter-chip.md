# FilterChip

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasBrand의 브랜드 필터, V2EvSelect의 충전기 타입
- 파일: src/components/filter-chip/FilterChip.tsx, FilterChip.module.scss, FilterChip.stories.tsx, FilterChip.stories.module.scss
- 훅: useDragScroll
- layer: ui

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| aria-label | string | 필수 | 칩 목록 이름 |
| items | FilterChipItem[] | 필수 | 칩 목록 |
| value | string[] | 필수 | 선택한 칩 value 목록 |
| onChange | (value: string[]) => void | 필수 | 칩 클릭 시 바뀐 value 목록으로 실행 |
| className | string | 없음 | 최상위 추가 클래스 |

FilterChipItem
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| value | string | 필수 | 칩 값 |
| label | string | 필수 | 칩 글자 |
| icon | string | 없음 | icon 폴더 파일명, logo와 함께 사용 불가 |
| logo | string | 없음 | logo 폴더 파일명, icon과 함께 사용 불가 |
- icon과 logo 중 하나 필수

주유소 브랜드
| 상표 | 표시 |
| --- | --- |
| SK에너지 | gas-station-line 아이콘 |
| GS칼텍스 | gs-caltex 로고 |
| S-OIL | s-oil 로고 |
| 현대오일뱅크 | hyundai-oilbank 로고 |
| 알뜰 | altteul 로고 |
| 자가상표 | gas-station-line 아이콘 |

충전기 타입
| 충전 타입 | 표시 |
| --- | --- |
| DC콤보 | ev-dc-combo-line 아이콘 |
| NACS(테슬라) | ev-nacs-line 아이콘 |
| AC완속 | ev-ac-line 아이콘 |
| 차데모 | ev-chademo-line 아이콘 |

## 구조
```
div.filterchip role="group"
└ button.item type="button", items 수만큼 반복
  ├ SvgIcon.icon 또는 SvgIcon logo
  └ span.text
```
- 선택한 칩: aria-pressed="true", is-selected 클래스
- 아이콘과 로고: SvgIcon noShrink, aria-hidden="true"
- 로고: 클래스 없음

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 목록 | 가로 배치, 칩 간격 6, 가로 스크롤, 스크롤바 숨김, overscroll-behavior-x none |
| 목록 좌우 여백 | 화면 좌우 여백, 모바일 16, 태블릿 768 이상 24, PC 1024 이상 32, scroll-padding-inline 같은 값 |
| 칩 | 높이 40, 여백 왼쪽 8 오른쪽 14, 아이콘과 글자 간격 8, 세로 가운데, 줄어들지 않음, 테두리 1px gray 30, inset 테두리 0, 모서리 radius full, 배경 white |
| 칩 전환 | 배경, 테두리, inset 테두리 0.2초 |
| 아이콘 | 크기 20, 색 칩 글자색, 색 0.2초 전환 |
| 로고 | 크기 20, 로고 원래 색 |
| 글자 | body m 16 500, 줄 높이 1.5, gray 80, 색 0.2초 전환 |
| 포커스 링 | 2px blue 70, 간격 -5px로 칩 안쪽 표시 |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 선택 안 됨 hover | 칩 | 테두리 blue 70, inset 테두리 1px blue 70 |
| 선택 안 됨 active | 칩 | 테두리 blue 70, inset 테두리 1px blue 70, 배경 gray 10 |
| 선택됨, is-selected | 칩 | 테두리 blue 70, inset 테두리 1px blue 70, 배경 blue 10 |
| 선택됨, is-selected | 글자, 아이콘 | gray 90 |
- 선택됨은 hover와 active에서 값 변화 없음
- 선택 전환 시 칩 크기 변화 없음

## 동작과 접근성
- 칩 클릭: 선택 안 된 칩은 value에 추가, 선택된 칩은 value에서 제거한 목록으로 onChange 실행, 여러 개 선택
- 목록: role="group", aria-label
- 칩: button type="button", aria-pressed로 선택 상태 전달
- 아이콘과 로고: aria-hidden="true"로 낭독 제외
- 칩 hover: hover 가능한 정밀 포인터 기기에서만 적용
- 칩 선택 시 이동: 목록의 보이는 영역 밖으로 1px 넘게 잘린 칩만 잘린 쪽 칩 끝을 scroll-padding 안쪽 경계에 맞추는 위치로 가로 이동
- 처음 표시 시 이동: 선택한 첫 칩에 칩 선택 시와 같은 판정과 이동을 애니메이션 없이 적용, document.fonts.ready 후 다시 적용
- 키보드 포커스 시 이동: 브라우저 기본 포커스 스크롤 다음 프레임에 포커스한 칩이 :focus-visible이면 칩 선택 시와 같은 판정과 이동 적용
- 마우스와 터치 포커스: 이동 없음
- 마우스 드래그: 왼쪽 버튼을 누른 채 5px 넘게 움직이면 드래그로 판정, 포인터 고정 후 가로 스크롤
- 드래그 후 클릭: 손을 뗀 뒤 클릭 1회 무시, 다음 pointerdown이나 keydown에서 해제
- 터치와 펜: 브라우저 기본 스크롤
- 마우스를 누르는 동안 글자 선택 방지
- 동작 줄이기: 칩 이동 애니메이션 없음

## 스토리
- title "Components/FilterChip", layout centered
- 너비 360 래퍼 안에 출력, 칩 선택과 Controls의 value 연동

| 스토리 | 내용 |
| --- | --- |
| Default | 주유소 브랜드, aria-label "브랜드 필터", 주유소 브랜드 표 순서, value ['s-oil'] |
| Icon | 충전기 타입, aria-label "충전기 타입", 충전기 타입 표 순서, value ['dc-combo'] |
