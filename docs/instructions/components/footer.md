# Footer

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html 푸터, 768은 form-tablet.html, 390은 form-mobile.html
- 파일: src/components/main/footer/Footer.tsx, Footer.module.scss, Footer.stories.tsx
- 로고: src/assets/images/logo/github.svg, naver-blog.png
- layer: components

## props
- 없음

## 구조
```
footer.footer
└ div.body
  ├ p.copyright © 2027 이은혜
  └ ul.links role="list" aria-label="외부 링크"
    └ li, 2번 반복
      └ a.link target="_blank" rel="noopener"
        ├ 로고
        └ span.sr-only 링크 이름과 "새 창 열림"
```
- 위치: src/app/(main)/page.tsx의 main 닫는 태그 다음, container 안

| 링크 이름 | 주소 | 로고 |
| --- | --- | --- |
| GitHub | https://github.com/eunhye8767 | SvgIcon.logo-icon github, logo |
| 네이버 블로그 | https://blog.naver.com/hyunsoul1004 | next/image Image.logo-image naver-blog.png, alt="" |

- 링크 목록: Footer.tsx의 LINKS 상수 배열
- 로고 출력: LINKS 항목에 image가 있으면 next/image, 없으면 logo 값으로 SvgIcon 출력

## 스타일
| 대상 | 값 |
| --- | --- |
| footer | 배경 $main gray-90, 좌우 여백 --footer-padding-x |
| body | mx.flex 가로 배치, 세로 가운데, 양 끝 정렬, 최대 폭 v.$main-width content, 가로 가운데, 위아래 안쪽 여백 mx.fluid 28~48, 위 테두리 1px $main gray-70 |
| copyright | S-Core Dream 크기 fn.fluid 14~16 500, 줄 높이 1.5, 자간 -0.02em, 색 fn.dim 50 $text white |
| links | mx.flex 가로 배치, 간격 12 |
| link | position relative, mx.flex 가로 세로 가운데, 크기 --footer-link-size, 배경 --footer-link-bg-color, 모서리 radius full, transform scale(--footer-link-scale), 배경색과 transform transition 0.3초, mx.focus-ring $text white |
| logo-icon | 크기 --footer-icon-size, 색 $main gray-100 |
| logo-image | 높이 --footer-image-height, 너비 auto |

상태별 값
| 대상 | 평소 | 변경 |
| --- | --- | --- |
| link 배경 | --footer-link-bg-color fn.dim 40 $text white | 마우스 오버와 누름에서 $text white |
| link 크기 | --footer-link-scale 1 | 누름에서 0.94 |
| logo-icon 색 | $main gray-100 | 변경 없음 |

- 투명도 색: fn.dim에 $text white를 기준색으로 전달
- CSS 변수 기본값: footer에 선언, 화면 규칙, link의 마우스 오버, 누름 규칙에서 변수만 변경

화면별 배치
| 대상 | 767 이하 | 768~1023 | 1024 이상 |
| --- | --- | --- | --- |
| footer 좌우 여백 | v.$screen-padding-x mobile | v.$screen-padding-x tablet | v.$screen-padding-x pc |
| body | copyright 왼쪽, links 오른쪽 | 767 이하와 동일 | 767 이하와 동일 |
| link 크기 | 36 | 767 이하와 동일 | 52 |
| logo-icon 크기 | 20 | 767 이하와 동일 | 28 |
| logo-image 높이 | 17 | 767 이하와 동일 | 24 |

- 화면 구분: mx.tablet, mx.pc

## 동작과 접근성
- 시맨틱 태그: footer, p, ul, a
- footer 위치: main 밖에 두어 contentinfo 랜드마크로 제공
- 링크 목록: ul에 role="list", aria-label="외부 링크"
- 링크 이름: 링크 안 span.sr-only의 링크 이름과 "새 창 열림"
- 로고: SvgIcon의 aria-hidden, next/image의 alt=""
- 새 창 링크: target="_blank", rel="noopener"
- sr-only 기준 위치: link의 position relative
- 마우스 오버: mx.hover-only 사용
- prefers-reduced-motion: reduce: 크기 변화 없이 배경색만 변경

## 스토리
- title "Components/Footer", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
