# Gnb

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, nav.nav
- 파일: src/components/main/gnb/Gnb.tsx, Gnb.module.scss, Gnb.stories.tsx, Gnb.stories.module.scss
- 사용 컴포넌트: SvgIcon
- layer: components

## props
- 없음

## 구조
```
header.gnb
└ nav.nav aria-label="주 메뉴"
  ├ a.home href="#top" aria-label="홈"
  │ └ SvgIcon.icon home-fill
  └ ul.menu
    └ li.item, 메뉴 수만큼 반복, 좁은 화면 숨김 대상은 data-hidden-narrow
      └ a.link, 현재 메뉴에 is-active와 aria-current="location"
        └ span.text
```
- 메뉴: src/data/menu.json에서 관리, name을 메뉴 글자, href, section id로 함께 사용
- 메뉴 이름 변경 시 해당 section의 id도 같은 값으로 변경
- 클라이언트 컴포넌트: Gnb.tsx 맨 위 'use client'
- 현재 위치 확인: src/hooks/useActiveSection.ts, section id는 menu.json의 name
- useActiveSection 입력: section id 배열
- useActiveSection 출력: 현재 section id 또는 null, 현재 id를 직접 지정하는 함수

| name | 좁은 화면 숨김 |
| --- | --- |
| projects | |
| archive | hiddenNarrow true |
| contact | |

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| gnb | position fixed, 위 v.$gnb top, 좌우 0, 너비 fit-content, 가로 가운데, z-index gnb 20 |
| nav | 가로 배치, 간격 mx.fluid 6~8 |
| home | 너비와 높이 v.$gnb height, 가로 세로 가운데, 배경 $main gray-100, 모서리 radius full |
| icon | 크기 --svgicon-size fn.fluid 18~20, 색 white |
| menu | 가로 배치, 좌우 여백 mx.fluid 8~12, 배경 $main gray-100, 모서리 radius full, 높이는 link 높이 |
| link | 높이 v.$gnb height, 좌우 여백 mx.fluid 6~12, 세로 가운데, position relative, 모서리 radius full |
| text | S-Core Dream 글자 크기 min(fn.fluid 14~16, 4.4vw) 600, 줄 높이 1.5, 자간 -0.02em, 색 white, 아래로 2 이동, text-transform capitalize |
| link 위 원 | ::after, 6x6, 배경 $main green, 모서리 radius full, 위 mx.fluid 7~10, 가로 가운데, opacity 0, 아래로 10 이동 |
| 전환 | 색, 배경, opacity 0.3초, transform 0.3초 |
- v.$gnb: _variables.scss의 공통 변수, top은 fn.fluid 20~50, height는 fn.fluid 40~48
- 너비 v.$breakpoint 'mobile-min' 360 미만: Archive 숨김, 홈, Projects, Contact 표시
- 좁은 화면 숨김: .item[data-hidden-narrow]를 mx.mobile-min에서 display: none
- gnb 너비: 메뉴 바깥 좌우 영역의 클릭을 막지 않도록 내용에 맞춤
- transform 전환 시간: --gnb-motion-duration 기본 0초, prefers-reduced-motion: no-preference에서 0.3초

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| hover | home | 배경 $main blue-dark, 아이콘 white 유지 |
| hover | link | 글자 $main green, 글자 이동 2에서 5, 원 opacity 1, 원 이동 0 |
| active | home | hover 값 |
| active | link | hover 값 |
| is-active | link | hover와 같은 글자 색, 글자 이동, 원 opacity, 원 이동 |
| focus-visible | home, link | 포커스 링 2px white, 간격 -2px |
- 상태 규칙: --gnb-로 시작하는 CSS 변수만 다시 선언

## 동작과 접근성
- 시맨틱 태그: header, nav, ul
- nav: aria-label "주 메뉴"
- 홈 링크: aria-label "홈", 아이콘은 aria-hidden="true"로 낭독 제외
- link 위 원: content가 빈 문자열인 가상 요소로 낭독 제외
- Tab 순서: 홈, Projects, Archive, Contact, 너비 360 미만은 홈, Projects, Contact
- hover: hover 가능한 정밀 포인터 기기에서만 적용
- 동작 줄이기: 글자와 원 이동은 전환 없이 값만 변경
- 메뉴 이동: a의 href로 이동, preventDefault 사용하지 않음, 홈은 페이지 맨 위, 메뉴는 section 위쪽이 화면 위쪽에 오는 위치
- 이동 방식: 스크롤 과정 없이 해당 위치로 바로 이동
- 현재 위치 확인: 페이지 맨 아래에 닿으면 마지막 id, 오차 1px, 마지막 section이 문서에 없으면 이 조건 제외
- 그 외 위치 확인: 화면 세로 가운데가 들어 있는 section의 id, 해당 section이 없으면 null, 문서에 없는 id는 제외
- 확인 시점: 처음 표시할 때, 스크롤, 창 크기 변경, 확인은 requestAnimationFrame으로 프레임마다 한 번, section 위치는 확인할 때마다 읽음
- 스크롤 이벤트: passive
- 정리: 컴포넌트가 사라지면 이벤트, 타이머, requestAnimationFrame 해제
- 메뉴 클릭: 누른 메뉴를 바로 현재 메뉴로 지정, 홈은 현재 메뉴 없음
- 이동 중 확인 중지: 누른 뒤 또는 마지막 scroll 이벤트 뒤 100ms 동안 scroll 이벤트가 없으면 이동 종료, scrollend 사용하지 않음
- 이동 종료 후: 바로 확인하지 않고 다음 스크롤이나 창 크기 변경부터 확인
- 이동 중 다른 메뉴 클릭: 새로 누른 메뉴로 변경
- Ctrl, Cmd, Shift, Alt 조합 클릭: 현재 메뉴 변경 없음
- 현재 메뉴: aria-current="location", 홈에는 현재 위치 표시 없음
- 이동 후 키보드: Enter로 이동하면 다음 Tab은 도착한 section 안에서 계속

## 스토리
- title "Components/Gnb", layout centered
- Gnb.stories.module.scss의 container 안에 출력, contain: layout으로 gnb fixed 위치 기준을 container로 지정, 480x148
- Hover, Active, FocusVisible: pseudo-states 파라미터로 상태 표시

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
| Hover | hover 상태 |
| Active | active 상태 |
| FocusVisible | focus-visible 상태 |
