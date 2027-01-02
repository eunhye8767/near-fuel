# Tab

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasBrand의 찾을 곳 탭
- 파일: src/components/tab/Tab.tsx, Tab.module.scss, Tab.stories.tsx, Tab.stories.module.scss
- 훅: useDirection
- layer: ui

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| items | { value: string, label: string }[] | 필수 | 탭 목록 |
| value | string | 필수 | 선택한 탭 value |
| onChange | (value: string) => void | 필수 | 다른 탭 선택 시 실행 |
| aria-label | string | 필수 | 탭 목록 이름 |
| action | ReactNode | 없음 | 탭 목록 오른쪽 버튼 |
| className | string | 없음 | 최상위 추가 클래스 |
| panelClassName | string | 없음 | 패널 추가 클래스 |
| children | ReactNode | 필수 | 선택한 탭의 패널 내용 |
| ref | Ref<TabHandle> | 없음 | 선택한 탭으로 포커스 이동 |
- items가 빈 배열이면 출력 없음
- value와 일치하는 탭이 없으면 첫 탭을 선택한 탭으로 표시
- TabHandle focus(): 선택한 탭으로 포커스 이동, preventScroll true로 스크롤 없음, Tab.tsx에서 export
- ref: React 19 prop으로 전달, useImperativeHandle로 연결

## 구조
```
div.tab
├ div.header
│ ├ div.list role="tablist"
│ │ ├ span.capsule aria-hidden="true"
│ │ └ button.item type="button" role="tab", items 수만큼 반복
│ └ action
└ div.panel role="tabpanel"
```
- 최상위 인라인 style: --tab-count에 탭 개수, --tab-index에 선택한 탭 index 출력
- 탭 목록: aria-label
- 탭: id, aria-selected, aria-controls는 패널 id, 선택한 탭 tabindex="0", 나머지 탭 tabindex="-1"
- 선택한 탭: is-selected 클래스
- 캡슐: useDirection 방향에 따라 is-left, is-right 클래스
- 패널: 1개, aria-labelledby는 선택한 탭 id, tabindex="0", 선택한 탭의 내용만 children으로 출력
- id: useId로 생성

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 헤더 | 가로 배치, 세로 가운데, 간격 8 |
| 탭 목록 | 가로 배치, position relative, 남은 너비 채움, 최소 너비 0, 여백 4, 배경 gray 10, 모서리 radius full |
| 캡슐 | position absolute, 위 4, 높이 40, 너비 탭 목록 안쪽 너비를 탭 개수로 나눈 값, 선택한 탭 index 위치, 배경 white, 모서리 radius full |
| 탭 | position relative, 같은 너비, 최소 너비 0, 높이 40, 배경 없음, 모서리 radius full, 글자 body m 16 500, 줄 높이 1.5, gray 70 |
| 탭 전환 | 글자색, 배경 0.2초 |
| 포커스 링 | 탭과 패널에 2px blue 70, 간격 2px |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 선택 안 된 탭 hover | 탭 | 글자 gray 80, 배경 white 투명도 30% |
| 선택 안 된 탭 active | 탭 | 글자 gray 90, 배경 white 투명도 50% |
| 선택, is-selected | 탭 | 글자 blue 70 700, cursor default |
- 선택한 탭은 hover와 active에서 값 변화 없음

캡슐 이동
| 항목 | 값 |
| --- | --- |
| 전환 속성 | left, right |
| 시간 | 0.3초 |
| 곡선 | cubic-bezier(0.4, 0, 0.2, 1) |
| is-right | 오른쪽 끝 지연 0초, 왼쪽 끝 지연 0.1초 |
| is-left | 왼쪽 끝 지연 0초, 오른쪽 끝 지연 0.1초 |
| 첫 렌더링 | 방향 없음, 지연 없음 |

## 동작과 접근성
- 탭 클릭: 선택 안 된 탭이면 onChange 실행, 이미 선택한 탭이면 onChange 실행 없음
- ArrowLeft, ArrowRight: 이전, 다음 탭으로 포커스 이동과 선택, 끝에서 반대쪽 끝으로 이동
- Home, End: 처음, 마지막 탭으로 포커스 이동과 선택
- 키 이동 대상이 현재 탭이면 onChange 실행 없음
- Tab 키: 탭 목록에서는 선택한 탭만 진입, 다음 Tab 키로 패널 이동
- 탭 hover: hover 가능한 정밀 포인터 기기에서만 적용
- 이동 방향: useDirection이 선택한 탭 index의 이전 값과 비교해 'right', 'left' 반환, 첫 렌더링은 null, 같은 값으로 다시 렌더링되면 마지막 방향 유지
- 동작 줄이기: 캡슐 이동 전환 없이 위치만 변경

## 스토리
- title "Components/Tab", layout centered
- 너비 360 래퍼 안에 출력, 패널에 선택한 탭 label 표시, 탭 선택과 Controls의 value 연동

| 스토리 | 내용 |
| --- | --- |
| Default | aria-label "찾을 곳", items 주유소, 전기, value gas |
| ThreeItems | items 탭 1, 탭 2, 탭 3, value first, 탭 개수별 캡슐 너비 확인용 |
