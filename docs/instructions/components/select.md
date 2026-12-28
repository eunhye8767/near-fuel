# Select

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRadius
- 파일: src/components/select/Select.tsx, Select.module.scss, Select.stories.tsx
- 접근성 기준: WAI-ARIA APG Select-Only Combobox
- layer: ui

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| label | string | 필수 | 선택 항목 이름 |
| options | { value: string, label: string }[] | 필수 | 항목 목록 |
| value | string | 필수 | 선택한 항목 value |
| onChange | (value: string) => void | 필수 | 다른 항목 선택 시 실행 |
| className | string | 없음 | 최상위 추가 클래스 |
- options가 빈 배열이면 출력 없음
- value와 일치하는 항목이 없으면 첫 항목을 선택 항목으로 표시

## 구조
```
div.select
├ button.trigger type="button" role="combobox"
│ ├ span.label, 선택 항목 label
│ └ SvgIcon.arrow chevron-down-bold
└ ul.list role="listbox"
  └ li.option role="option", options 수만큼 반복
    └ span.item
      ├ span.text
      └ SvgIcon.check check-bold, 선택 항목만 출력
```
- 트리거: aria-haspopup="listbox", aria-expanded, aria-controls는 목록 id, 열림 중 aria-activedescendant는 커서 항목 id
- 트리거 aria-label: "{label} {선택 항목 label}, {label} 변경"
- 목록: aria-label은 label 값
- 항목: aria-selected
- id: useId로 생성
- 아이콘: SvgIcon noShrink, aria-hidden="true"

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 래퍼 | position relative, inline-block, vertical-align middle, 아이콘 크기 22 |
| 트리거 | 가로 배치, 세로 가운데, 간격 2, 최소 높이 typo.$page-title-line-height 44 |
| 트리거 글자 | title m 30 700, 줄 높이 typo.$page-title-line-height 44, 자간 typo.$title-tracking -0.02em, 어그로, blue 70 |
| 밑줄 | 트리거 글자 ::after, 글자 상자 아래 끝에서 위로 6, 왼쪽 0, 너비 글자 너비, 두께 3, blue 70 |
| 화살표 | 크기 22, blue 70, 회전 0도 |
| 목록 | 래퍼 아래 끝에서 위로 3 겹친 위치, 왼쪽 0, z-index dropdown 2000, 너비 108, 테두리 2px blue 70, 모서리 radius xl 16, 배경 white, overflow hidden |
| 목록 닫힘 | visibility hidden, clip-path inset(0 0 100% 0) |
| 항목 | cursor pointer, 배경 없음, 두 번째 항목부터 위 테두리 1px gray 10 |
| 항목 내용 | 가로 배치, 세로 가운데, 양 끝 정렬, 간격 4, 최소 높이 48, 여백 위아래 11 좌우 14, title xs 22 700, 줄 높이 1, 자간 typo.$title-tracking -0.02em, 어그로, gray 90 |
| 항목 글자 | 위 여백 4 |
| 체크 | 크기 22, 항목 글자색 |
| 포커스 링 | 트리거에 2px blue 70, 간격 2px |
- 트리거 글자와 항목 글자: 부모 글자 속성 상속 없이 Select에서 지정
- 트리거 줄 높이: PageTitle 제목 줄 높이와 같은 typo.$page-title-line-height 사용

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 열림, is-opened | 화살표 | 180도 회전 |
| 열림, is-opened | 목록 | visibility visible, clip-path inset(0) |
| 키보드 커서, is-active | 항목 | 배경 gray 10 |
| hover | 항목 | 배경 gray 10 |
| 선택, is-selected | 항목 글자, 체크 | blue 70 |

## 동작과 접근성
키보드
| 키 | 닫힘 | 열림 |
| --- | --- | --- |
| Enter, Space | 선택 항목에 커서를 두고 열기 | 커서 항목 선택 후 닫기 |
| ArrowDown, ArrowUp | 선택 항목에 커서를 두고 열기 | 커서 1칸 이동, 처음과 끝에서 멈춤 |
| Alt+ArrowDown | 선택 항목에 커서를 두고 열기 | 동작 없음 |
| Alt+ArrowUp | 동작 없음 | 커서 항목 선택 후 닫기 |
| Home, End | 처음, 마지막 항목에 커서를 두고 열기 | 처음, 마지막 항목으로 커서 이동 |
| Escape | 동작 없음 | 선택 변경 없이 닫기 |
| Tab | 기본 포커스 이동 | 커서 항목 선택 후 닫기, 기본 포커스 이동 |
| 글자 입력 | 선택 항목 다음부터 입력한 글자로 시작하는 항목에 커서를 두고 열기 | 커서 다음부터 입력한 글자로 시작하는 항목으로 커서 이동 |
- 글자 입력: Space, Alt, Ctrl, Meta 조합 제외, 대소문자 구분 없음, 마지막 항목 다음은 처음 항목부터 탐색
- Space keyup: 기본 동작 차단

마우스와 포커스
- 트리거 클릭: 닫힘이면 선택 항목에 커서를 두고 열기, 열림이면 선택 변경 없이 닫기, 클릭 후 트리거에 focus() 실행
- 항목 클릭: 항목 선택 후 닫기, 트리거에 focus() 실행
- 목록 mousedown: 기본 동작 차단으로 트리거 포커스 유지
- 바깥 pointerdown: 선택 변경 없이 닫기
- onChange: 선택한 항목 value가 현재 value와 다를 때만 실행
- 포커스: 열림 중에도 트리거에 유지, 항목은 포커스 받지 않음
- 커서 배경: 키보드로 열거나 키보드로 커서를 옮기면 표시, 마우스로 열면 표시 없음
- 열림, 닫힘 애니메이션: 목록 clip-path, visibility 0.2초 전환
- 화살표 회전: transform 0.2초 전환
- 동작 줄이기: 목록과 화살표 전환 없음
- 항목 hover: hover 가능한 정밀 포인터 기기에서만 적용

## 스토리
- title "Components/Select", layout centered
- 항목 선택과 Controls의 value 연동

| 스토리 | 내용 |
| --- | --- |
| Default | label "반경", options 1km, 2km, 3km, value '3' |
