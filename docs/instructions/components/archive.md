# Archive

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html section#archive, 768은 archive-tablet.html, 390은 archive-mobile.html
- 파일: src/components/main/archive/Archive.tsx, scroll.ts, Archive.module.scss, Archive.stories.tsx
- 데이터: src/data/archive.json
- 사용 컴포넌트: SvgIcon, next/image
- 훅: useDragScroll
- layer: components
- 범위: 화살표 이동, 마우스 드래그, 탭 전환, 현재 카드와 화살표 상태 갱신, 마우스 오버와 포커스 스타일
- 역할: scroll.ts는 카드 위치와 이동 대상 계산, Archive.tsx는 이벤트와 state

## props
- 없음

## 구조
```
section#archive.archive aria-labelledby 제목
└ div.body
  ├ h2.title Archive
  ├ div.tabs role="group" aria-label="작업 종류"
  │ └ button.tab, 3번 반복, aria-pressed, 선택된 탭에 is-selected
  │   ├ span.tab-text
  │   └ span.tab-count 해당 탭의 카드 수
  ├ ul.list role="list" aria-label="작업 목록", 드래그 이동 중 is-dragging, 그 외 이동 중 is-moving
  │ └ li.item, 현재 카드에 is-active, 선택된 탭에 해당하지 않으면 hidden
  │   └ a.link target="_blank" rel="noopener" draggable={false}
  │     ├ div.thumbnail > Image.image alt="" draggable={false}
  │     ├ h3.name
  │     ├ p.description
  │     │ ├ span description 문구
  │     │ └ span.layout layout 문구
  │     └ div.more
  │       ├ span.more-text 사이트 보기
  │       ├ SvgIcon.more-icon external-link-line
  │       └ span.sr-only 새 창 열림
  └ div.controls
    ├ button.arrow aria-label="이전 작업", SvgIcon.arrow-icon arrow-left-line
    ├ p.count > span.current 현재 카드 순서, " / 선택된 탭의 카드 수"
    └ button.arrow aria-label="다음 작업", SvgIcon.arrow-icon arrow-right-line
```
- title, tabs, list, controls: body의 직접 자식, 화면별 배치는 grid-template-areas로만 변경
- 탭 이름과 카드 수: span 사이 공백 출력, 접근성 이름 예: "프로젝트 4"
- 설명과 화면 대응 표기: span 사이 공백 출력, 접근성 이름 예: "플랫폼 소개 페이지 반응형"
- tab-count: 시안의 sup 대신 span 사용, 위 첨자 위치는 vertical-align super, 사용자 확정
- 모든 button: type="button"
- 이전 작업 버튼 aria-disabled="true": 1024 이상은 첫 카드 전체가 list 안에 보일 때, 1023 이하는 첫 카드가 현재 카드이고 전체가 list 안에 보일 때만 출력
- 다음 작업 버튼 aria-disabled="true": 1024 이상은 마지막 카드 전체가 list 안에 보일 때, 1023 이하는 마지막 카드가 현재 카드이고 전체가 list 안에 보일 때만 출력

| archive.json 키 | 내용 |
| --- | --- |
| category | 작업 종류, project 또는 ai |
| title | name 문구 |
| description | description 문구 |
| layout | 화면 대응 방식, 반응형 또는 적응형(PC) |
| url | 링크 주소 |
| image | src/assets/images/main의 썸네일 파일명 |

- 카드 순서: archive.json 순서
- 카드, 탭별 카드 수, count의 카드 수: archive.json 항목 추가, 삭제만으로 변경
- 썸네일: Archive.tsx의 IMAGES에서 import.meta.glob으로 src/assets/images/main의 archive-*.png 일괄 로드, image 파일명으로 선택
- 썸네일 파일 없음: Image 출력 생략, thumbnail 테두리 유지
- archive.json 항목 없음: section 출력 생략

| TABS label | category | 카드 수 |
| --- | --- | --- |
| 전체 | null | archive.json 전체 |
| 프로젝트 | project | category project |
| AI 작업 | ai | category ai |

- 탭 목록: Archive.tsx의 TABS 상수 배열
- 선택된 탭, 현재 카드: Archive.tsx의 tabIndex, activeIndex state, 초기값 0
- 현재 카드 순서: 선택된 탭의 카드 안에서의 순서
- 카드가 0개인 탭: count 0 / 0, 화살표 2개 모두 aria-disabled="true"

## 스타일
| 대상 | 값 |
| --- | --- |
| archive | 배경 $surface white |
| body | grid, 영역 --archive-body-areas, 열 --archive-body-columns, 위아래 여백 mx.fluid 72~120 |
| title | S-Core Dream 크기 fn.fluid 36~64 최대 너비 1280, 600, 줄 높이 1, 자간 -0.04em, 색 $main gray-100, 정렬 --archive-align |
| tabs | mx.flex 배치 방향 --archive-tabs-direction, 세로 정렬 flex-start, 간격 --archive-tabs-gap, 위 여백 --archive-tabs-margin-top |
| tab | position relative, mx.focus-ring offset 2px * -1, 위 스크롤 여백 mx.gnb-scroll-margin으로 v.$gnb top + v.$gnb height + 8 |
| tab-text | S-Core Dream 크기 fn.fluid 16~22, 굵기 --archive-tab-font-weight, 줄 높이 1.4, 자간 -0.02em, 색 --archive-tab-color, 줄바꿈 없음, 색 transition 0.3초 |
| tab-count | S-Core Dream 크기 fn.fluid 12~13, 굵기 --archive-tab-font-weight, 줄 높이 0, 자간 -0.02em, 색 --archive-tab-color, vertical-align super, 색 transition 0.3초 |
| 선택된 탭 | --archive-tab-font-weight 600, --archive-tab-color $main blue |
| list | mx.flex, 간격 mx.fluid 12~24, 좌우 여백 --archive-list-padding, overflow-x auto, mx.scrollbar-hidden, scroll-snap-type --archive-list-snap-type, overscroll-behavior-x none |
| 이동 중 list | is-dragging, is-moving에서 --archive-list-snap-type none |
| item | flex-shrink 0, 너비 --archive-item-width, scroll-snap-align --archive-item-snap-align |
| link | position relative, display block, mx.focus-ring offset 2px * -1, 위 스크롤 여백 mx.gnb-scroll-margin으로 v.$gnb top + v.$gnb height + 8 |
| thumbnail | 비율 376:287, 테두리 1px $main gray-5, 모서리 radius l, overflow hidden |
| image | 너비와 높이 100%, object-fit cover, transform scale(--archive-image-scale), transform transition 0.5초 |
| name | S-Core Dream 크기 fn.fluid 20~24 600, 줄 높이 fn.fluid 28~34, 자간 -0.02em, 색 $main gray-100, 위 여백 mx.fluid 16~28, 정렬 --archive-align |
| description | mx.flex 가로 배치, 세로 가운데, 가로 정렬 --archive-justify, 줄바꿈 wrap, S-Core Dream 크기 fn.fluid 14~16 400, 줄 높이 fn.fluid 22~26, 자간 -0.02em, 색 $main gray-60, 위 여백 mx.fluid 4~12, 정렬 --archive-align, text-wrap balance |
| layout | mx.flex 가로 배치, 세로 가운데, mx.separator-dot 크기 2, 색 $main gray-60, 좌우 여백 6, 줄바꿈 없음, 글자 스타일은 description에서 상속 |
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
- CSS 변수 기본값: archive에 선언, 화면 규칙, tab의 is-selected 규칙, list의 is-dragging, is-moving 규칙, item의 is-active 규칙, 마우스 오버 규칙, arrow의 비활성 규칙에서 변수만 변경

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
| list 좌우 여백 | (100% - item 너비) / 2 | 767 이하와 동일 | 왼쪽 0, 오른쪽 120 |
| item 너비 | min(80vw, max(272, (100svh - 208) * 376 / 287)) | 767 이하와 동일 | 380 |
| item scroll-snap-align | center | center | start |
| is-active가 아닌 item | opacity --archive-item-opacity 0.4, opacity transition 0.3초 | 767 이하와 동일 | 투명도 변화 없음 |
| controls | 위 여백 mx.fluid 20~28 | 767 이하와 동일 | align-self end로 왼쪽 열의 맨 아래, 왼쪽 여백 11 * -1 |

- 화면 구분: mx.mobile-max, mx.tablet, mx.tablet-max, mx.pc
- list 오른쪽 끝: body 오른쪽 여백 없이 모든 화면에서 page container 오른쪽 끝까지 확장
- 1023 이하 tabs 가운데 정렬: 첫 tab과 마지막 tab의 바깥 여백 auto, 탭 전체 너비가 화면보다 넓으면 여백이 0이 되어 첫 tab부터 표시
- 1024 이상 controls 왼쪽 여백: 화살표 버튼 48 안의 아이콘 28에서 선 시작 위치를 title 왼쪽에 맞춤
- 1023 이하 item 너비: 화면이 낮으면 이미지와 글이 함께 보이도록 너비 축소, 최소 272, 376 / 287은 thumbnail의 이미지 비율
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
- prefers-reduced-motion: reduce: 색만 변경, image 확대와 more-icon 이동 없음, 화살표, 드래그, 카드 포커스 이동은 behavior instant

카드 위치
- 카드 정렬 위치: 1024 이상은 카드 왼쪽이 list 왼쪽, 1023 이하는 카드 가운데가 list 가운데에 오는 스크롤 위치, 0과 최대 스크롤 위치 사이로 제한
- 화면 구분: matchMedia와 BREAKPOINT.pc
- 현재 카드: 정렬 위치가 현재 스크롤 위치와 가장 가까운 카드, 차이가 1px 이내로 같으면 앞 카드, 스크롤이 끝에 있으면 마지막 카드
- 갱신 시점: list 스크롤, ResizeObserver의 list 크기 변경, 탭 변경
- 이동 종료: 마지막 scroll 이벤트 후 100ms
- 이동 중 scroll-snap-type 해제: Safari 16.4는 스크립트로 이동한 뒤 레이아웃이 바뀌면 이전에 정렬된 카드로 되돌아가므로 이동이 끝난 뒤 scroll-snap-type 재적용

화살표
- 이동: 클릭마다 카드 1개씩 이동, behavior smooth
- 이동 중 다시 클릭: 이동 중인 목표 카드에서 1개 더 이동
- 스크롤 끝에서 이전 작업 클릭: 정렬 위치가 최대 스크롤 위치보다 작은 카드 중 마지막 카드로 이동
- 비활성 화살표: 클릭, Enter, Space로 이동하지 않음, Enter와 Space는 포커스 유지
- 누른 뒤 비활성으로 바뀌는 버튼은 포커스 유지를 위해 disabled 대신 aria-disabled 사용, 검토에서 위반 항목으로 분류하지 않음

드래그
- 대상: 마우스, 터치와 펜은 브라우저 기본 스크롤
- list 이동 대상: 놓은 위치를 카드 정렬 위치와 비교해 계산, 정렬 위치가 1px 이내로 같은 카드는 한 위치로 계산
- 다음 방향: 놓은 위치가 다음 정렬 위치까지 거리의 20%를 넘지 않은 첫 번째 정렬 위치로 이동
- 이전 방향: 놓은 위치가 이전 정렬 위치까지 거리의 20%를 넘지 않은 마지막 정렬 위치로 이동
- 드래그 거리 1px 미만: 현재 카드의 정렬 위치로 이동
- 이동할 위치가 최대 스크롤 위치: 마지막 카드를 목표로 지정
- pointercancel, 영역 밖에서 마우스 버튼을 놓은 경우: 놓은 위치를 기준으로 같은 이동 실행
- 드래그 후 링크 이동: useDragScroll의 클릭 방지로 차단
- tabs: 가로로 스크롤할 내용이 있을 때 드래그로 스크롤, 놓은 위치 유지

탭
- 클릭: 카드 표시 변경과 스크롤 위치 0 이동을 같은 프레임에 실행, 전환 효과 없음
- 탭 변경 시 진행 중인 이동 취소, 현재 카드는 첫 카드

키보드
- 탭, 화살표: Tab으로 이동, Enter와 Space로 실행
- 카드에 포커스: 브라우저 기본 스크롤과 SideProject의 포커스 스크롤 이후에도 일부만 보이면 해당 카드의 정렬 위치로 이동

## 스토리
- title "Components/Archive", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
