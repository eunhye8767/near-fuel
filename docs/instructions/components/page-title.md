# PageTitle

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasBrand, V2Ev, V2SrchAfter
- 파일: src/components/page-title/PageTitle.tsx, PageTitle.module.scss, PageTitle.stories.tsx
- 사용 컴포넌트: Select
- layer: components

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| area | 'my', 'this' | 필수 | my 내 주변, this 이 주변 |
| target | 'gas', 'ev' | 필수 | gas 주유소, ev 충전소 |
| radius | '1', '2', '3' | 필수 | 반경, km 단위 |
| onRadiusChange | (radius: string) => void | 필수 | 반경 선택 시 실행 |

target별 문구
| target | 대상 | 안내 문구 |
| --- | --- | --- |
| gas | 주유소 | 실제 현장 판매가와 다를 수 있습니다. |
| ev | 충전소 | 배터리 상태에 따라 충전 속도가 다를 수 있습니다. |

## 구조
```
header.pagetitle
├ div.title
│ ├ div.area
│ │ ├ span.text, 내 주변 또는 이 주변
│ │ └ Select
│ └ div.text, 가까운 {대상}는?
└ p.notice, 안내 문구
```
- Select: label "반경", options 1km, 2km, 3km, value radius
- 제목 요소는 div, 제목 태그 없음

## 스타일
| 대상 | 값 |
| --- | --- |
| 헤더 | 세로 배치, 제목과 안내 문구 간격 4 |
| 제목 | 세로 배치, 줄 사이 간격 0 |
| 첫째 줄 | 가로 배치, 세로 가운데, 간격 위아래 0 좌우 12, 너비가 부족하면 Select 다음 줄 이동 |
| 제목 글자 | title m 30 700, 줄 높이 typo.$page-title-line-height 44, 자간 typo.$title-tracking -0.02em, 어그로, 글자색 body 기본값 gray 90 |
| 둘째 줄 | 너비가 부족하면 단어 단위 줄바꿈 |
| 안내 문구 | 가로 배치, 글자 크기 --pagetitle-notice-size 기본 body s 14, 화면 너비 v.$breakpoint 'mobile-min' 360 미만 body xs 12, 굵기 400, 줄 높이 body s 14 × 1.4로 고정, 자간 -0.04em, gray 70 |
| 안내 문구 앞 표시 | ::before content '*', 줄어들지 않음 |
- 제목 줄 높이: Select 글자 줄 높이와 같은 typo.$page-title-line-height 사용

## 동작과 접근성
- 반경 선택: Select에서 다른 값 선택 시 onRadiusChange 실행
- 반경 선택 키보드, 포커스, aria: Select 기준
- 읽는 순서: 지역 글자, Select, "가까운 {대상}는?", 안내 문구

## 스토리
- title "Components/PageTitle", layout centered
- Controls: area, target, radius inline-radio
- 반경 선택과 Controls의 radius 연동

| 스토리 | 내용 |
| --- | --- |
| Default | 주유소 내 주변, area my, target gas, radius '3' |
