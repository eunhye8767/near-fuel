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
    └ li, 메뉴 수만큼 반복
      └ a.link
        └ span.text
```
- 메뉴: Gnb.tsx의 MENUS 상수 배열

| 글자 | href |
| --- | --- |
| Projects | #projects |
| Archive | #archive |
| Contact | #contact |

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| gnb | position fixed, 위 50, 좌우 0, 너비 fit-content, 가로 가운데, z-index gnb 20 |
| nav | 가로 배치, 간격 8 |
| home | 48x48, 가로 세로 가운데, 배경 $main gray-100, 모서리 radius full |
| icon | 크기 20, 색 white |
| menu | 가로 배치, 좌우 여백 12, 배경 $main gray-100, 모서리 radius full, 높이는 link 높이 48 |
| link | 높이 48, 좌우 여백 12, 세로 가운데, position relative, 모서리 radius full |
| text | S-Core Dream 16 600, 줄 높이 1.5, 자간 -0.02em, 색 white, 아래로 2 이동 |
| link 위 원 | ::after, 6x6, 배경 $main green, 모서리 radius full, 위 10, 가로 가운데, opacity 0, 아래로 10 이동 |
| 전환 | 색, 배경, opacity 0.3초, transform 0.3초 |
- gnb 너비: 메뉴 바깥 좌우 영역의 클릭을 막지 않도록 내용에 맞춤
- transform 전환 시간: --gnb-motion-duration 기본 0초, prefers-reduced-motion: no-preference에서 0.3초

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| hover | home | 배경 $main blue-dark, 아이콘 white 유지 |
| hover | link | 글자 $main green, 글자 이동 2에서 5, 원 opacity 1, 원 이동 0 |
| active | home | hover 값, 크기 94% |
| active | link | hover 값, 크기 94% |
| focus-visible | home, link | 포커스 링 2px white, 간격 -2px |
- 상태 규칙: --gnb-로 시작하는 CSS 변수만 다시 선언

## 동작과 접근성
- 시맨틱 태그: header, nav, ul
- nav: aria-label "주 메뉴"
- 홈 링크: aria-label "홈", 아이콘은 aria-hidden="true"로 낭독 제외
- link 위 원: content가 빈 문자열인 가상 요소로 낭독 제외
- Tab 순서: 홈, Projects, Archive, Contact
- hover: hover 가능한 정밀 포인터 기기에서만 적용
- 동작 줄이기: 글자와 원 이동, 크기 변경은 전환 없이 값만 변경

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
