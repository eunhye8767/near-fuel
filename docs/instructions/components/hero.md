# Hero

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, h1.tl, div.tl-m, img.wn.in, span.tx 위치 2300, 2440, 2580인 세 줄
- 움직임 시안: docs/design/portfolio-main-design.zip의 title-motion.html, editor-motion.html
- 파일: src/components/main/hero/Hero.tsx, HeroTitle.tsx, HeroEditor.tsx, Hero.module.scss, Hero.stories.tsx, Hero.stories.module.scss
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
├ div.phrase-background HeroEditor.tsx
├ div.editor-layer
│ └ div.editor
│   └ Image.editor-image src/assets/images/main/editor.png alt=""
└ div.phrase-layer
  └ p.phrase
    └ span.line, 3번 반복
      ├ span.word
      └ span.word
```
- HeroTitle.tsx, HeroEditor.tsx: 'use client' 컴포넌트, Hero.tsx는 서버 컴포넌트 유지
- 조절 상자: span.design의 ::before
- span 사이 공백: h1 접근성 이름 "DESIGN INTO CODE" 유지
- phrase-background: 문구 뒤 회색 배경, 스크롤하면 visual을 덮음
- editor-layer: 코드 창을 화면에 고정하는 요소
- phrase-layer: 문구가 일반 스크롤로 지나가는 요소, 높이는 코드 창 회전에 쓰는 스크롤 거리
- 딤: 1023 이하 editor의 ::after
- 문구: HeroEditor.tsx의 PHRASE_LINES 상수 배열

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
| visual | 배경 $main blue, 격자, 위 여백 v.$gnb top + v.$gnb height + fn.fluid 36~86, 아래 여백 fn.fluid 32~59 + 코드 창 시작 높이의 75% |
| 격자 | 80x80, 시작 위치 왼쪽 위, 선 1px, $surface white 12% |
| title | 글자 크기 min(fn.fluid 52~164, 17vw), SB Aggro 700, preload 사용, 줄 높이 0.8, 자간 -0.02em, 색 $text white, mx.flex 세로 배치, 가로 가운데, 간격 13em, position relative, 위 14em |
| design | position relative |
| brace | 너비 183em, 높이 194em, position absolute, 위 115em, 왼쪽 calc(50% + 189em), 색 $main lime |
| tag | 너비 220em, 높이 134em, position absolute, 위 276em, 왼쪽 calc(50% - 433em), 색 $main lime |
| phrase-background | 배경 $main gray-90은 prefers-reduced-motion: no-preference에서만 적용 |
| editor-layer | 위 여백 코드 창 시작 높이의 75% * -1은 prefers-reduced-motion: reduce에서만 적용 |
| editor | 너비 90vw 최대 1280, 높이 너비 * 3 / 4에서 시작해 진행값에 따라 변경, overflow hidden, 가로 가운데, 테두리 1px $main editor-border, 모서리 radius l, 배경 $main editor-background |
| editor-image | 너비와 높이 100%, object-fit cover, object-position 0 50% |
| 조절 상자 | design 기준 위 -31em, 오른쪽 -13em, 아래 -1em, 왼쪽 -10em |
| 조절 상자 선 | $main sky 3em, 상자 바깥에서 8em 안쪽 |
| 조절 상자 모서리 | 18em $main sky, 가운데 12em $surface white |
| phrase | 위아래 여백은 prefers-reduced-motion: reduce에서만 mx.fluid 150~200 |
| line | 배치 방향 --hero-line-direction, 가로 가운데 |
| word | S-Core Dream, 크기 --hero-word-size, 굵기 --hero-word-weight 300, 줄 높이 --hero-word-line-height, 자간 -0.03em, 색 --hero-word-color $text white, 줄바꿈 없음 |
| name | --hero-word-weight 600, --hero-word-color $main green |
- em 값: fn.em(값, 164)로 계산, 164는 $-base title-size
- DESIGN, INTO, CODE: title의 flex 항목
- title 위 14em: 어그로 글꼴이 줄 상자 가운데보다 위에 그려지는 차이 보정 값
- brace, tag 크기: SvgIcon의 size prop 대신 클래스로 너비와 높이 지정, 글자 크기는 title 값 사용
- 코드 창 시작 너비: $-base editor-width, 시작 높이는 editor-height, 겹침 높이 editor-overlap은 editor-width * 3 / 4 * 0.75로 계산
- 코드 창 끝 너비: v.$main-width photo, About 사진과 같은 값 사용
- 격자, 조절 상자: background 그라데이션 레이어로 출력
- z-index: 작성하지 않고 마크업 순서로 표시
- 문구 배경: 동작 줄이기 미설정 시 phrase-background, 동작 줄이기 설정 시 page의 container 배경 사용
- CSS 변수 기본값: hero에 선언, name, 화면 규칙, prefers-reduced-motion: no-preference 규칙에서 변수만 변경
- 진행값으로 계산하는 변수: --hero-editor-progress를 지정하는 editor-layer와 그 하위 요소에 선언

화면별 배치
| 화면 | line | word |
| --- | --- | --- |
| 기본 | --hero-line-direction column, 세로 배치, 가로 가운데 | 한 줄에 하나, line마다 2줄 |
| mx.pc 1024 이상 | --hero-line-direction row, 가로 배치, 간격 mx.fluid 16~28 | 두 word가 flex 1 1 0으로 같은 너비, 왼쪽 word는 오른쪽 정렬, 오른쪽 word는 왼쪽 정렬 |

| prefers-reduced-motion | 화면 | --hero-word-size | --hero-word-line-height |
| --- | --- | --- | --- |
| no-preference | 1023 이하 | v.$main-width photo * 0.2 | 1.3 |
| no-preference | mx.pc 1024 이상 | min(fn.fluid 48~88 최대 너비 1280, (50vw - (v.$main-width photo + 80) / 2 - 16) / 4) | 1.6 |
| reduce | 전체 | fn.fluid 48~88 | 1.6 |

- PC 가운데 기준: 두 word 사이, 세 줄 모두 같은 기준선 사용

애니메이션
- 적용 조건: 애니메이션, 재생 전 숨김, visual과 코드 창 고정, 코드 창 회전, 딤, 문구 이동은 prefers-reduced-motion: no-preference에서만 적용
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

코드 창 스크롤 진행값: p는 --hero-editor-progress, 0~2, 범위(a, b)는 clamp(0, (p - a) / (b - a), 1)
- --hero-editor-progress: hero에 0 선언, HeroEditor.tsx에서 editor-layer와 phrase-layer에 지정
- --hero-line-spread: hero에 0 선언, HeroEditor.tsx에서 line마다 0~1로 지정
- 범위 계산: Hero.module.scss의 -range 함수, 0~1 구간에서 시작 값과 끝 값 사이를 바꾸는 계산은 -shrink 함수, 회전값 계산은 -rotate 함수 사용
- 위치와 높이 계산: visual 높이는 -visual-height 함수, 두 번째 행 높이는 -phrase-row-height 함수, phrase의 위 위치는 -phrase-top 함수, phrase의 translate 시작 값은 -phrase-start 함수 사용

배치와 고정
- hero: grid, 첫 번째 행 높이 visual 높이, 두 번째 행 높이 S + H + 작아진 코드 창 높이의 절반
- 높이에 svh, lvh 사용 금지: 영역 높이는 화면 높이와 관계없이 내용 기준으로 지정

| 값 | 변수 | 기본 | mx.tablet 768 이상 | mx.pc 1024 이상 |
| --- | --- | --- | --- | --- |
| 코드 창 고정 영역 높이 H | --hero-layer-height, v.$main-height editor-layer | v.$main-width photo * 4 / 3 + 160 | 668 | 800 |
| 스크롤 거리 S | --hero-scroll-length | v.$main-width photo * 1.7 + 600 | 기본과 같음 | 820 |

| 대상 | 값 |
| --- | --- |
| visual | 두 행 전체에 배치, position sticky, top 0, phrase-background가 위로 올라오며 덮음 |
| phrase-background | 두 번째 행, position relative |
| editor-layer | 두 행 전체에 배치, position sticky, top 0, 높이 H, perspective 1200px |
| editor | position absolute, 위 0, 왼쪽 50%, translate로 가로 가운데, 세로 가운데 위치는 시작 visual 높이 - 시작 높이 / 4, 끝 H / 2 |
| phrase-layer | 두 번째 행, position relative, 높이 S |

- 작아진 코드 창 세로 위치: 화면 맨 위에서 H / 2, 화면 높이와 관계없이 같은 위치에 고정
- About 연결: About의 위 여백이 H / 2 + 사진 높이의 절반만큼 겹쳐 사진이 작아진 코드 창과 같은 위치를 덮음
- editor 위치: position absolute와 translate만 사용해 스크롤 중 아래 내용의 위치를 바꾸지 않음

코드 창 크기: 시작 + (끝 - 시작) * 범위(0, 1)

| 값 | 시작 | 끝 |
| --- | --- | --- |
| 너비 | 90vw 최대 1280 | v.$main-width photo |
| 높이 | 너비 * 3 / 4 | 너비 * 4 / 3 |

코드 창 회전: rotateY(z * 22deg) rotateX(z * z * 6deg) rotateZ(z * 7deg)

| 값 | 범위 |
| --- | --- |
| 기울기 시작 a | 범위(1, 1.15), --hero-tilt |
| 반대쪽 회전 b | 범위(1.15, 1.75) |
| 정면 복귀 c | 범위(1.75, 1.9) |

- 회전값 z: --hero-rotate, (b * 2 - a) * (1 - c)로 계산
- 진행값 0~1: 크기만 변경, 회전 없음
- 딤: 1023 이하에만 출력, 배경 fn.dim(50, $main editor-background), opacity는 --hero-tilt

문구 이동
- phrase: position absolute, 좌우 0, 위 H / 2 + 작아진 코드 창 높이의 절반 + 100 - 글자 크기 * (줄 높이 / 2 - 0.54)
- 0.54: 글자 크기 대비 줄 가운데에서 글자 위쪽까지의 비율, 코드 창 하단에서 글자까지 100을 맞추는 값
- 코드 창과 문구 간격: 코드 창 시작 크기부터 작아질 때까지 100 유지, p 0~1에서 phrase의 translate를 시작 코드 창 높이 / 4 - H / 2 - 작아진 코드 창 높이의 절반에서 0으로 변경
- p 1 이후: phrase는 translate 없이 일반 스크롤로 이동

mx.pc
- word: translate로 (v.$main-width photo + 80) / 2 * --hero-line-spread만큼 왼쪽 word는 왼쪽, 오른쪽 word는 오른쪽으로 이동
- 벌어짐: 문구가 코드 창에 닿기 전에 벌어지고 코드 창을 벗어나면 다시 붙음, 코드 창과 문구가 겹치지 않음

1023 이하
- line 높이: 글자 크기 * 줄 높이 * 2 + --hero-line-stay, 마지막 line 외 150, 마지막 line 150 + H * 0.3
- word: position sticky, 첫 번째 word는 top H / 2 - 글자 크기 * 줄 높이, 두 번째 word는 top H / 2, 두 word가 코드 창 세로 가운데에 멈춤
- word 여백: 첫 번째 word의 아래 여백과 두 번째 word의 위 여백 * -1을 글자 크기 * 줄 높이로 지정, 두 word의 고정이 같은 스크롤 위치에서 풀림
- 다음 line이 올라오면 앞 line의 고정이 풀려 같이 위로 이동, 두 line이 겹치지 않음
- 두 번째, 세 번째 line: p 0~1에서 translate를 150 * 앞 line 개수 * -1에서 0으로 변경, 처음에는 세 line이 붙어 있음
- 마지막 line: About 사진이 코드 창을 덮을 때까지 코드 창 가운데 유지

## 동작과 접근성
- 시맨틱 태그: section, h1, p
- h1 접근성 이름: "DESIGN INTO CODE"
- 기호: SvgIcon의 aria-hidden="true"로 낭독 제외
- 코드 창 이미지: alt=""로 낭독 제외
- 조절 상자: content가 빈 문자열인 가상 요소로 낭독 제외
- 코드 창 이미지 로드: preload로 먼저 로드, sizes는 src/constants/image-width.ts의 IMAGE_WIDTH.editor로 계산
- 재생 시작: 처음 표시할 때 스크롤 위치가 visual 높이보다 작으면 h1에 is-playing 추가
- 다시 재생: phrase-background가 visual을 모두 덮으면 is-playing 삭제, 다시 보이면 처음부터 재생, 일부라도 보이는 동안 다시 재생하지 않음
- 재생 상태 확인: 처음 표시할 때와 passive scroll 이벤트, requestAnimationFrame으로 프레임마다 한 번 확인
- 코드 창 진행 목표값: 스크롤 위치가 phrase-layer 위쪽의 문서 기준 위치보다 작으면 스크롤 위치 / phrase-layer 위쪽 위치, 그 뒤에는 1 + (스크롤 위치 - phrase-layer 위쪽 위치) / phrase-layer 높이, 최댓값 2
- 진행값 따라가기: passive scroll 이벤트와 requestAnimationFrame으로 프레임마다 (목표값 - 현재값) * (1 - Math.exp(-경과 시간 ms / 140))만큼 이동, 경과 시간은 최대 50ms
- 진행값 지연 제한: 이동한 뒤 목표값과의 차이를 최대 0.15로 제한, 빠르게 스크롤해도 About 사진이 코드 창에 닿기 전에 회전 종료
- 따라가기 종료: 목표값과의 차이가 0.0005보다 작으면 목표값으로 맞추고 반복 종료
- 목표값으로 바로 변경: 처음 표시할 때, editor-layer 크기 변경, prefers-reduced-motion 설정 변경, 목표값과의 차이가 1보다 클 때
- editor-layer 크기 확인: ResizeObserver 사용, 처음 표시할 때의 진행값은 ResizeObserver의 첫 실행으로 지정
- 주소창 접힘과 펼침: editor-layer 크기가 바뀌지 않아 진행값 따라가기 유지
- 문구 벌어짐 계산: 회전 전 코드 창의 위와 아래를 editor-layer 세로 가운데와 editor의 offsetHeight로 계산하고 line의 화면 위치와 비교
- 떨어진 거리 d: line 위 + 글자 크기 * 0.33 - 코드 창 아래, 코드 창 위 - (line 아래 - 글자 크기 * 0.33) 중 큰 값
- 벌어짐 값 t: 1 - d / (글자 크기 * 0.9)를 0~1로 제한, t * t * (3 - 2 * t)로 변환
- 코드 창과 문구 움직임: state 미사용, 화면 너비 구분은 CSS로 처리, 스크롤을 올리면 반대로 진행
- 정리: 컴포넌트 해제 시 ResizeObserver disconnect, scroll, prefers-reduced-motion change 이벤트 해제, requestAnimationFrame 취소
- 동작 줄이기: prefers-reduced-motion: reduce에서 애니메이션, 재생 전 숨김, visual과 코드 창 고정, 코드 창 축소, 회전, 딤, 문구 이동 미적용, 조절 상자와 기호를 처음부터 표시, --hero-editor-progress와 --hero-line-spread는 0 유지

## 스토리
- title "Components/Hero", layout fullscreen
- meta의 decorators로 Hero.stories.module.scss의 container 안에 출력, container 배경 $main gray-90, 메인 페이지 container 배경과 같은 값

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
