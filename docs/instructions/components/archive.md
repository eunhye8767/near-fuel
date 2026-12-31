# Archive

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html section#archive, 768은 archive-tablet.html, 390은 archive-mobile.html
- 파일: src/components/main/archive/Archive.tsx, Archive.module.scss, Archive.stories.tsx
- 데이터: src/data/archive.json
- 사용 컴포넌트: SvgIcon, next/image
- layer: components
- 범위: 전체 탭과 첫 카드가 선택된 멈춘 화면, 마우스 오버와 포커스 스타일, 화살표 이동, 드래그, 탭 전환, 개수와 버튼 상태 변경은 작성하지 않음

## props
- 없음

## 구조
```
section#archive.archive aria-labelledby 제목
└ div.body
  ├ h2.title Archive
  ├ div.tabs role="group" aria-label="작업 종류"
  │ └ button.tab, 3번 반복, aria-pressed, 첫 탭에 is-selected
  │   ├ span.tab-text
  │   └ span.tab-count 해당 탭의 카드 수
  ├ ul.list role="list" aria-label="작업 목록"
  │ └ li.item, 첫 카드에 is-active
  │   └ a.link target="_blank" rel="noopener"
  │     ├ div.thumbnail > Image.image alt=""
  │     ├ h3.name
  │     ├ p.description
  │     └ div.more
  │       ├ span.more-text 사이트 보기
  │       ├ SvgIcon.more-icon external-link-line
  │       └ span.sr-only 새 창 열림
  └ div.controls
    ├ button.arrow aria-label="이전 작업" disabled, SvgIcon.arrow-icon arrow-left-line
    ├ p.count > span.current 1, " / 전체 수"
    └ button.arrow aria-label="다음 작업", SvgIcon.arrow-icon arrow-right-line
```
- title, tabs, list, controls: body의 직접 자식, 화면별 배치는 grid-template-areas로만 변경
- 탭 이름과 카드 수: span 사이 공백 출력, 접근성 이름 예: "프로젝트 4"
- tab-count: 시안의 sup 대신 span 사용, 위 첨자 위치는 vertical-align super, 사용자 확정
- 모든 button: type="button"
- 이전 작업 버튼 disabled: 선택된 카드가 첫 카드일 때 출력, 다음 작업 버튼은 마지막 카드일 때 출력

| archive.json 키 | 내용 |
| --- | --- |
| category | 작업 종류, project 또는 ai |
| title | name 문구 |
| description | description 문구 |
| url | 링크 주소 |
| image | src/assets/images/main의 썸네일 파일명 |

- 카드 순서: archive.json 순서
- 카드, 탭별 카드 수, 전체 수: archive.json 항목 추가, 삭제만으로 변경
- 썸네일: Archive.tsx의 IMAGES에서 import.meta.glob으로 src/assets/images/main의 archive-*.png 일괄 로드, image 파일명으로 선택
- 썸네일 파일 없음: Image 출력 생략, thumbnail 테두리 유지
- archive.json 항목 없음: section 출력 생략

| TABS label | category | 카드 수 |
| --- | --- | --- |
| 전체 | null | archive.json 전체 |
| 프로젝트 | project | category project |
| AI 작업 | ai | category ai |

- 탭 목록: Archive.tsx의 TABS 상수 배열
- 선택된 탭, 카드: Archive.tsx의 SELECTED_TAB_INDEX, ACTIVE_ITEM_INDEX 상수, 둘 다 0

## 스타일
| 대상 | 값 |
| --- | --- |
| archive | 배경 $surface white |
| body | grid, 영역 --archive-body-areas, 열 --archive-body-columns, 위아래 여백 mx.fluid 72~120 |
| title | S-Core Dream 크기 fn.fluid 36~64 최대 너비 1280, 600, 줄 높이 1, 자간 -0.04em, 색 $main gray-100, 정렬 --archive-align |
| tabs | mx.flex 배치 방향 --archive-tabs-direction, 세로 정렬 flex-start, 간격 --archive-tabs-gap, 위 여백 --archive-tabs-margin-top |
| tab | position relative, mx.focus-ring offset 2px * -1 |
| tab-text | S-Core Dream 크기 fn.fluid 16~22, 굵기 --archive-tab-font-weight, 줄 높이 1.4, 자간 -0.02em, 색 --archive-tab-color, 줄바꿈 없음, 색 transition 0.3초 |
| tab-count | S-Core Dream 크기 fn.fluid 12~13, 굵기 --archive-tab-font-weight, 줄 높이 0, 자간 -0.02em, 색 --archive-tab-color, vertical-align super, 색 transition 0.3초 |
| 선택된 탭 | --archive-tab-font-weight 600, --archive-tab-color $main blue |
| list | mx.flex, 간격 mx.fluid 12~24, 좌우 여백 --archive-list-padding, overflow-x auto, mx.scrollbar-hidden, scroll-snap-type x mandatory, overscroll-behavior-x none |
| item | flex-shrink 0, 너비 --archive-item-width, scroll-snap-align --archive-item-snap-align |
| link | position relative, display block, mx.focus-ring offset 2px * -1 |
| thumbnail | 비율 376:287, 테두리 1px $main gray-5, 모서리 radius l, overflow hidden |
| image | 너비와 높이 100%, object-fit cover, transform scale(--archive-image-scale), transform transition 0.5초 |
| name | S-Core Dream 크기 fn.fluid 20~24 600, 줄 높이 fn.fluid 28~34, 자간 -0.02em, 색 $main gray-100, 위 여백 mx.fluid 16~28, 정렬 --archive-align |
| description | S-Core Dream 크기 fn.fluid 14~16 400, 줄 높이 fn.fluid 22~26, 자간 -0.02em, 색 $main gray-60, 위 여백 mx.fluid 4~12, 정렬 --archive-align, text-wrap balance |
| more | mx.flex 가로 배치, 세로 가운데, 가로 정렬 --archive-justify, 위 여백 mx.fluid 12~16 |
| more-text | S-Core Dream 크기 fn.fluid 14~16 600, 줄 높이 fn.fluid 22~24, 자간 -0.02em, 색 --archive-more-color, 아래 테두리 1px --archive-more-color, 글자색과 테두리 색 transition 0.3초 |
| more-icon | 크기 fn.fluid 12~14, 왼쪽 여백 6, 색 --archive-more-color, 색 transition 0.3초 |
| controls | mx.flex 가로 배치, 세로 가운데, 가로 정렬 --archive-justify, 간격 mx.fluid 4~12 |
| arrow | mx.flex 가로 배치, 가로 세로 가운데, 크기 fn.fluid 44~48, mx.focus-ring offset 2px * -1 |
| arrow-icon | 크기 fn.fluid 24~28, 색 --archive-arrow-color, 색 transition 0.3초 |
| 비활성 arrow | mx.disabled, --archive-arrow-color $main gray-10 |
| count | S-Core Dream 크기 fn.fluid 14~16 500, 줄 높이 1, 자간 -0.02em, 색 $main gray-50 |
| current | 굵기 600, 색 $main gray-100 |

- $main gray-5: 시안 썸네일 테두리 #dcdcdc, src/styles/base/_color.scss $main에 추가
- name, description 줄바꿈: 말줄임 없이 줄바꿈
- 포커스 offset 2px * -1: list, tabs의 스크롤 영역 안에서 outline이 잘리지 않게 안쪽으로 표시
- 탭 카드 수 색과 굵기: tab-text와 같은 --archive-tab-color, --archive-tab-font-weight 사용
- CSS 변수 기본값: archive에 선언, 화면 규칙, tab의 is-selected 규칙, item의 is-active 규칙, 마우스 오버 규칙, arrow의 비활성 규칙에서 변수만 변경

화면별 배치
| 대상 | 767 이하 | 768~1023 | 1024 이상 |
| --- | --- | --- | --- |
| body 배치 | title, tabs, list, controls 한 열 minmax(0, 1fr) | 767 이하와 동일 | 왼쪽 304 열에 title, tabs, controls, 오른쪽 minmax(0, 1fr) 열에 list, 행 auto auto 1fr |
| body 왼쪽 여백 | 0 | 0 | max(v.$screen-padding-x pc, (100% - v.$main-width content) / 2) |
| 정렬 | title, name, description 가운데, more, controls 가로 가운데 | 767 이하와 동일 | 왼쪽 |
| tabs | 가로 배치, 간격 fn.fluid 18~28, 위 여백 fn.fluid 16~24, 좌우 여백 v.$screen-padding-x mobile, overflow-x auto, mx.scrollbar-hidden | 좌우 여백 v.$screen-padding-x tablet, 그 외 767 이하와 동일 | 세로 배치, 간격 14, 위 여백 40 |
| 첫 tab, 마지막 tab | 왼쪽, 오른쪽 여백 auto | 767 이하와 동일 | 여백 없음 |
| tab-count | mx.sr-only | 표시 | 표시 |
| list 위 여백 | mx.fluid 20~32 | 767 이하와 동일 | 0 |
| list 좌우 여백 | (100% - 80vw) / 2 | 767 이하와 동일 | 왼쪽 0, 오른쪽 120 |
| item 너비 | 80vw | 767 이하와 동일 | 380 |
| item scroll-snap-align | center | center | start |
| is-active가 아닌 item | opacity --archive-item-opacity 0.4, opacity transition 0.3초 | 767 이하와 동일 | 투명도 변화 없음 |
| controls | 위 여백 mx.fluid 20~28 | 767 이하와 동일 | align-self end로 왼쪽 열의 맨 아래, 왼쪽 여백 11 * -1 |

- 화면 구분: mx.mobile-max, mx.tablet, mx.tablet-max, mx.pc
- list 오른쪽 끝: body 오른쪽 여백 없이 모든 화면에서 page container 오른쪽 끝까지 확장
- 1023 이하 tabs 가운데 정렬: 첫 tab과 마지막 tab의 바깥 여백 auto, 탭 전체 너비가 화면보다 넓으면 여백이 0이 되어 첫 tab부터 표시
- 1024 이상 controls 왼쪽 여백: 화살표 버튼 48 안의 아이콘 28에서 선 시작 위치를 title 왼쪽에 맞춤
- 1023 이하 list 좌우 여백: $-base item-width default 값으로 계산, 카드가 가운데에 멈춤
- 0.4 투명도 카드 명도 대비: 사용자가 확정한 값

## 동작과 접근성
- 시맨틱 태그: section, h2, h3, p, ul, button
- 제목 순서: section 제목 h2, 카드 제목 h3
- section 접근성 이름: aria-labelledby로 h2 id archive-title 연결
- 탭 묶음: role="group" aria-label="작업 종류", 선택 상태는 aria-pressed
- 카드 목록: ul에 role="list", aria-label="작업 목록"
- 767 이하 탭 카드 수: mx.sr-only, 접근성 이름에 유지
- 새 창 링크: target="_blank", rel="noopener", 링크 안 sr-only "새 창 열림"
- 썸네일: alt="", 카드 제목이 링크 이름 제공
- 화살표 아이콘: SvgIcon의 aria-hidden, 버튼 이름은 aria-label
- 썸네일 로드: next/image 기본 지연 로드, sizes는 Archive.tsx의 IMAGE_SIZES, 1024 이상 380px, 그 외 80vw
- 마우스 오버: mx.hover-only 사용, 바뀌는 값은 CSS 변수로 선언하고 마우스 오버 규칙에서 변수만 변경
- tab, arrow 마우스 오버: --archive-tab-color, --archive-arrow-color로 색만 $main blue로 0.3초 변경
- 카드 마우스 오버: 카드 틀은 그대로, image만 --archive-image-scale 1.08로 0.5초 확대, more-text 글자와 아래 선, more-icon 색을 --archive-more-color로 $main blue로 0.3초 변경
- more-icon 이동: @keyframes more-icon-move로 제자리와 오른쪽 위 3px 사이를 왕복 이동, 한 방향 0.5초, alternate, infinite, 마우스 오버 중 계속 반복, animation은 link의 마우스 오버 규칙 안 more-icon 자식 선택자에 작성
- 아이콘 반복 이동: 사용자가 확정한 동작, About resume-icon과 동일, WCAG 2.2.2의 5초 제한과 관계없이 검토에서 위반 항목으로 분류하지 않음
- prefers-reduced-motion: reduce: 색만 변경, image 확대와 more-icon 이동 없음

## 스토리
- title "Components/Archive", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
