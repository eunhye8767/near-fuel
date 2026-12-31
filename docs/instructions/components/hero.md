# Hero

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, h1.tl, div.tl-m, img.wn.in, span.tx 위치 2300, 2440, 2580인 세 줄
- 움직임 시안: docs/design/portfolio-main-design.zip의 title-motion.html
- 파일: src/components/main/hero/Hero.tsx, HeroTitle.tsx, Hero.module.scss, Hero.stories.tsx, Hero.stories.module.scss
- 사용 컴포넌트: SvgIcon, next/image
- layer: components

## props
- 없음

## 구조
```
section.hero
├ div.visual
│ └ h1.title HeroTitle.tsx, 화면 표시 중 is-playing
│   ├ span.design DESIGN
│   ├ span INTO
│   ├ span CODE
│   ├ SvgIcon.brace motion title-brace
│   └ SvgIcon.tag motion title-tag
├ Image.editor src/assets/images/main/editor.png alt=""
└ p.phrase
  └ span.line, 3번 반복
    ├ span.word
    └ span.word
```
- HeroTitle.tsx: 'use client' 컴포넌트, Hero.tsx는 서버 컴포넌트 유지
- 조절 상자: span.design의 ::before
- span 사이 공백: h1 접근성 이름 "DESIGN INTO CODE" 유지
- 문구: Hero.tsx의 PHRASE_LINES 상수 배열

| 줄 | 왼쪽 word | 오른쪽 word |
| --- | --- | --- |
| 1 | 디자인과 | 구현의 |
| 2 | 간극을 | 좁히는 |
| 3 | UI 개발자 | 이은혜 |

- 이은혜: isName true, name 클래스 추가
- line 사이, word 사이 공백: 한 문장으로 낭독

## 스타일
| 대상 | 값 |
| --- | --- |
| visual | 배경 $main blue, 격자, 위 여백 v.$gnb top + v.$gnb height + fn.fluid 36~86, 아래 여백 fn.fluid 32~59 + 코드 창 높이의 75% |
| 격자 | 80x80, 시작 위치 왼쪽 위, 선 1px, $surface white 12% |
| title | 글자 크기 fn.fluid 52~164, SB Aggro 700, 줄 높이 0.8, 자간 -0.02em, 색 $text white, mx.flex 세로 배치, 가로 가운데, 간격 13em, position relative, 위 14em |
| design | position relative |
| brace | 너비 183em, 높이 194em, position absolute, 위 115em, 왼쪽 calc(50% + 189em), 색 $main lime |
| tag | 너비 220em, 높이 134em, position absolute, 위 276em, 왼쪽 calc(50% - 433em), 색 $main lime |
| editor | 너비 90vw 최대 1280, 비율 4:3, object-fit cover, 가로 가운데, 테두리 1px $main editor-border, 모서리 radius l, 배경 $main editor-background, 위 여백 코드 창 높이의 75% * -1 |
| 조절 상자 | design 기준 위 -31em, 오른쪽 -13em, 아래 -1em, 왼쪽 -10em |
| 조절 상자 선 | $main sky 3em, 상자 바깥에서 8em 안쪽 |
| 조절 상자 모서리 | 18em $main sky, 가운데 12em $surface white |
| phrase | 위아래 여백 mx.fluid 150~200 |
| line | 배치 방향 --hero-line-direction, 가로 가운데 |
| word | S-Core Dream, 크기 fn.fluid 48~88, 굵기 --hero-word-weight 300, 줄 높이 1.6, 자간 -0.03em, 색 --hero-word-color $text white, 줄바꿈 없음 |
| name | --hero-word-weight 600, --hero-word-color $main green |
- em 값: fn.em(값, 164)로 계산, 164는 $-base title-size
- DESIGN, INTO, CODE: title의 flex 항목
- title 위 14em: 어그로 글꼴이 줄 상자 가운데보다 위에 그려지는 차이 보정 값
- brace, tag 크기: SvgIcon의 size prop 대신 클래스로 너비와 높이 지정, 글자 크기는 title 값 사용
- 코드 창 너비: $-base editor-width, 겹침 높이 editor-overlap은 editor-width * 3 / 4 * 0.75로 계산
- 격자, 조절 상자: background 그라데이션 레이어로 출력
- z-index: 작성하지 않고 마크업 순서로 표시
- 문구 배경: page의 container 배경 사용
- CSS 변수 기본값: hero에 선언, name과 PC 화면 규칙에서 변수만 변경

화면별 배치
| 화면 | line | word |
| --- | --- | --- |
| 기본 | --hero-line-direction column, 세로 배치, 가로 가운데 | 한 줄에 하나, 전체 6줄 |
| mx.pc 1024 이상 | --hero-line-direction row, 가로 배치, 간격 mx.fluid 16~28 | 두 word가 flex 1 1 0으로 같은 너비, 왼쪽 word는 오른쪽 정렬, 오른쪽 word는 왼쪽 정렬 |

- PC 가운데 기준: 두 word 사이, 세 줄 모두 같은 기준선 사용

애니메이션
- 적용 조건: 애니메이션, 재생 전 숨김, 스크롤 이동은 prefers-reduced-motion: no-preference에서만 적용
- 재생 전: 조절 상자 opacity 0, brace와 tag scale 0, DESIGN, INTO, CODE는 처음부터 표시
- animation 선언: title의 is-playing 하위 규칙
- 조절 상자 위치: $-base box-top, box-right, box-bottom, box-left는 기본 inset과 hero-box-resize에서 함께 사용, 이동 범위 box-y는 100% + 14em, box-x는 100% + 5em

조절 상자 hero-box-resize: design::before, 2.5초, 지연 0.5초, both
- inset 계산식: 위 -31em + (100% + 14em) * 비율, 오른쪽 -13em + (100% + 5em) * 비율, 아래 -1em + (100% + 14em) * 비율, 왼쪽 -10em + (100% + 5em) * 비율

| 시점 | 위, 아래 비율 | 오른쪽 비율 | 왼쪽 비율 | opacity | 다음 시점까지의 timing-function |
| --- | --- | --- | --- | --- | --- |
| 0% | 0.5 | 0.5 | 0.5 | 0 | cubic-bezier(0.22, 1, 0.36, 1) |
| 3% | 지정하지 않음 | 지정하지 않음 | 지정하지 않음 | 1 | 지정하지 않음 |
| 20% | 0 | 0.24 | 0.24 | 1 | cubic-bezier(0.45, 0, 0.4, 1) |
| 34% | 0 | 0.44 | 0.08 | 지정하지 않음 | cubic-bezier(0.45, 0, 0.4, 1) |
| 47% | 0 | 0.06 | 0.36 | 지정하지 않음 | cubic-bezier(0.45, 0, 0.4, 1) |
| 59% | 0 | 0.3 | 0.16 | 지정하지 않음 | cubic-bezier(0.45, 0, 0.4, 1) |
| 72% | 0 | 0.62 | 0 | 지정하지 않음 | linear |
| 78% | 0 | 0.62 | 0 | 지정하지 않음 | cubic-bezier(0.3, 0, 0.15, 1) |
| 100% | 0 | 0 | 0 | 1 | 없음 |

기호 등장 hero-symbol-pop: brace와 tag, 0.5초, cubic-bezier(0.34, 1.7, 0.5, 1), both
- scale 0, rotate -25deg에서 scale 1, rotate 0deg로 변경, transform 대신 scale, rotate 속성 사용

| 대상 | 지연 | transform-origin |
| --- | --- | --- |
| brace | 3초 | 12% 48% |
| tag | 3.3초 | 88% 36% |

기호 반복: svg 안의 path, cubic-bezier(0.45, 0, 0.55, 1), infinite, alternate, backwards

| 대상 | 애니메이션 | 움직임 | 한 방향 시간 | 지연 |
| --- | --- | --- | --- | --- |
| brace 첫 번째 path | hero-path-left | translateX 0에서 -8px | 3초 | 3.6초 |
| brace 마지막 path | hero-path-right | translateX 0에서 8px | 3초 | 3.6초 |
| tag 첫 번째 path | hero-path-left | translateX 0에서 -8px | 2.4초 | 4초 |
| tag 가운데 path | hero-path-tilt | rotate -5deg에서 7deg, transform-box fill-box, transform-origin center | 2.8초 | 4.3초 |
| tag 마지막 path | hero-path-right | translateX 0에서 8px | 2.4초 | 4초 |

- 기호의 반복 움직임은 사용자가 확정한 값, 검토에서 위반 항목으로 분류하지 않음
- 8px: svg 좌표 기준 값이라 fn.rem, fn.em 변환 없음
- brace와 tag 안의 svg: 반복 움직임 중 잘림 방지를 위해 overflow visible
- 재생 시작 제어: is-playing 클래스로 처리, title-brace.svg, title-tag.svg와 SvgIcon에 style 미작성

스크롤 이동: translate 속성 사용

| 대상 | translate |
| --- | --- |
| brace | 0 calc(var(--hero-scroll-y) * -0.3) |
| tag | 0 calc(var(--hero-scroll-y) * -0.15) |

- --hero-scroll-y: hero에 0px 선언, HeroTitle.tsx에서 h1에 px 단위로 지정

## 동작과 접근성
- 시맨틱 태그: section, h1, p
- h1 접근성 이름: "DESIGN INTO CODE"
- 기호: SvgIcon의 aria-hidden="true"로 낭독 제외
- 코드 창 이미지: alt=""로 낭독 제외
- 조절 상자: content가 빈 문자열인 가상 요소로 낭독 제외
- 코드 창 이미지 로드: preload로 먼저 로드, sizes는 src/constants/image-width.ts의 IMAGE_WIDTH.editor로 계산
- 재생 시작: IntersectionObserver로 h1이 1px 이상 보이면 h1에 is-playing 추가
- 다시 재생: h1이 화면에서 완전히 사라지면 is-playing 삭제, 다시 보이면 처음부터 재생, 일부라도 보이는 동안 다시 재생하지 않음
- 스크롤 위치: h1이 보이는 동안 passive scroll 이벤트와 requestAnimationFrame으로 프레임마다 한 번 window.scrollY를 --hero-scroll-y에 지정, 0 미만은 0, state 미사용
- 다시 보이기 시작할 때: 현재 스크롤 위치로 --hero-scroll-y 지정
- 정리: 컴포넌트 해제 시 observer disconnect, scroll 이벤트 해제, requestAnimationFrame 취소
- 동작 줄이기: prefers-reduced-motion: reduce에서 애니메이션, 재생 전 숨김, 스크롤 이동 미적용, 조절 상자와 기호를 처음부터 표시

## 스토리
- title "Components/Hero", layout fullscreen
- meta의 decorators로 Hero.stories.module.scss의 container 안에 출력, container 배경 $main gray-90, 메인 페이지 container 배경과 같은 값

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
