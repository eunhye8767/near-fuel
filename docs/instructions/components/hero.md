# Hero

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, h1.tl, div.tl-m, img.wn.in
- 파일: src/components/main/hero/Hero.tsx, Hero.module.scss, Hero.stories.tsx
- 사용 컴포넌트: SvgIcon, next/image
- layer: components

## props
- 없음

## 구조
```
section
├ div.visual
│ └ h1.title
│   ├ span.design DESIGN
│   ├ span INTO
│   ├ span CODE
│   ├ SvgIcon.brace motion title-brace
│   └ SvgIcon.tag motion title-tag
└ Image.editor src/assets/images/main/editor.png alt=""
```
- 조절 상자: span.design의 ::before
- span 사이 공백: h1 접근성 이름 "DESIGN INTO CODE" 유지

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
- em 값: fn.em(값, 164)로 계산, 164는 $-base title-size
- DESIGN, INTO, CODE: title의 flex 항목
- title 위 14em: 어그로 글꼴이 줄 상자 가운데보다 위에 그려지는 차이 보정 값
- brace, tag 크기: SvgIcon의 size prop 대신 클래스로 너비와 높이 지정, 글자 크기는 title 값 사용
- 코드 창 너비: $-base editor-width, 겹침 높이 editor-overlap은 editor-width * 3 / 4 * 0.75로 계산
- 격자, 조절 상자: background 그라데이션 레이어로 출력
- z-index: 작성하지 않고 마크업 순서로 표시

## 동작과 접근성
- 시맨틱 태그: section, h1
- h1 접근성 이름: "DESIGN INTO CODE"
- 기호: SvgIcon의 aria-hidden="true"로 낭독 제외
- 코드 창 이미지: alt=""로 낭독 제외
- 조절 상자: content가 빈 문자열인 가상 요소로 낭독 제외
- 코드 창 이미지 로드: preload로 먼저 로드, sizes는 Hero.tsx의 EDITOR_ 상수로 계산

## 스토리
- title "Components/Hero", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
