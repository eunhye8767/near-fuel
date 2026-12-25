버튼 컴포넌트 4종

[기준]
- 시안: docs/design/near-fuel-design.zip
- 토큰: src/styles/ 아래 color, typography, variables
- 규칙: .claude/rules/, README "11. 코딩 컨벤션"
- 위치: src/components/button/
- 우선순위: 기본 상태는 시안 값 그대로
- 예외: [Button 옵션 기준]의 모든 size 좌우 여백 12, 모서리는 시안과 달라도 이 문서 기준 적용, Button 모서리 6, 시안 8

[컴포넌트 구분]
| 컴포넌트 | 옵션 | 사용 버튼 |
| Button | variant: default, primary, primaryText / size: s, m / capsule / iconLeft / iconRight / spinOnClick | 얼럿 닫기, 얼럿 주소 검색, 더보기, 서울 구로구 ○○동, 이 위치에서 다시 찾기 |
| TextButton | icon | 현재 위치로 찾기 |
| CircleButton | bordered / icon / spinOnClick | 가격 새로고침, 현재 위치로 이동 |
| TileButton | icon | 길찾기 |

[시안 값]
| 버튼 | 컴포넌트 | 시안 값 |
| 얼럿 닫기 | Button default | 높이 48, 모서리 8, 테두리 gray 30, 배경 white, 글자 gray 90 16 semibold |
| 얼럿 주소 검색 | Button primary | 높이 48, 모서리 8, 테두리와 글자 blue 70, 배경 white |
| 권한 없음 주소 검색 | Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 아이콘 search-status 22 | 좌우 여백 12, 간격 6, 아이콘 22 글자색 |
| 더보기 | Button default, iconRight chevron-down-line | 너비 100%, 간격 4, 아이콘 20 글자색 |
| 서울 구로구 ○○동 | Button default, size s, capsule, iconLeft map-pin-line, iconRight chevron-down-line | 높이 40, 테두리 gray 30, 글자 gray 90, 아이콘 18 글자색 |
| 이 위치에서 다시 찾기 | Button primaryText, size s, capsule, iconLeft refresh-line, spinOnClick | 높이 40, 테두리 gray 30, 글자 blue 70, 아이콘 18 글자색 |
| 현재 위치로 찾기 | TextButton | 최소 높이 44, 간격 6, 배경 없음, 글자 blue 70 16 semibold, 아이콘 20 글자색 |
| 가격 새로고침 | CircleButton bordered, spinOnClick | 48, 테두리 gray 30, 배경 white, 아이콘 gray 80 |
| 현재 위치로 이동 | CircleButton | 48, 테두리 없음, 배경 white, 아이콘 gray 90 |
| 길찾기 | TileButton | 72, 모서리 12, 배경 gray 10, 글자 gray 80 16 semibold, 간격 4, 아이콘 24 글자색 |

[공통 기준]
- 태그: 링크 주소가 있으면 <a>, 없으면 <button type="button">
- 새 창: rel="noopener noreferrer", 안내 문구는 aria-label이 있으면 aria-label 끝에, 없으면 .sr-only
- aria: 글자 없는 버튼은 aria-label 필수, 아이콘은 aria-hidden
- 웹 접근성: WCAG 2.2 AA, 시맨틱 태그
- 구조: 버튼 내부 아이콘과 텍스트는 각각 래퍼로 감쌈
- 아이콘 래퍼: SvgIcon의 span으로 대체, aria-hidden="true", 줄어듦 방지는 SvgIcon noShrink 옵션
- 텍스트 래퍼: mx.ellipsis-single로 1줄 말줄임, min-width: 0
- 말줄임 너비: Button, TextButton 최상위에 max-width: 100%
- 상태: hover, active, disabled 기본 적용, 트랜지션 적용
- 트랜지션 대상: color, background-color, border-color, transform
- 상태 규칙: 기본 규칙에 대체값이 있는 변수로 작성, 예: color: var(--button-hover-text-color, var(--button-text-color))
- 옵션: [data-variant='primary'], [data-variant='primaryText'], [data-size='s'], [data-shape='capsule'], [data-bordered]는 변수 값만 선언하고 상태 규칙은 작성하지 않음
- 중복 선언 금지: 기본과 같은 값은 옵션 data 속성 규칙에 다시 선언하지 않음
- 동작 줄이기: prefers-reduced-motion: reduce이면 회전과 크기 변화 생략
- 그림자: box-shadow 사용 금지, 테두리 대체용 inset 허용
- 테두리: 크기 차이 방지를 위해 테두리 없는 버튼도 1px solid transparent 적용, 색만 변경
- 글자 선택: user-select: none, 길게 누를 때 글자 선택과 복사 막기
- 터치 동작: touch-action: manipulation, 두 번 탭 확대 막기, 두 손가락 확대는 유지
- 클래스: 최상위에만 className으로 추가 클래스 전달
- 커스텀: 색, 크기는 최상위에 CSS 변수로 선언, 추가 클래스에서 변수 값만 변경
- 컴포넌트 스타일은 @layer ui 안에 작성, 조합 컴포넌트의 커스텀 클래스는 @layer components 안, 화면의 커스텀 클래스는 layer 밖
  [변수 선언 구조]
  - 각 컴포넌트 .module.scss 안에 $base map과 옵션 map을 두고, 값은 map에서 꺼내 CSS 변수로 출력
  - map 키는 CSS 변수 이름에서 컴포넌트 이름을 뺀 부분, 예: 키 hover-border-color → --button-hover-border-color
  - $base: 기본 상태의 모든 값, 크기와 색, 간격, 글자 포함
  - 옵션 map: 기본과 다른 값만 넣음, 같은 값 중복 금지
  - 출력: 최상위 클래스에서 $base를 @each로 출력, 옵션 data 속성 규칙에서 옵션 map을 @each로 출력
  - 색 값은 색 토큰에서 꺼내 map에 넣음, 직접 쓴 색상 코드 금지
  - 상태 규칙은 지금처럼 대체값이 있는 변수로 작성, map 구조와 별개

  | 컴포넌트 | $base | 옵션 map |
  | Button | 기본, size m, variant default 값 | $sizes: s / $variants: primary, primaryText / $shapes: capsule |
  | TextButton | 기본 값 | 없음 |
  | CircleButton | 테두리 없음 값 | $variants: bordered |
  | TileButton | 기본 값 | 없음 |

  [공통 mixin, src/styles/components/_button.scss]
  | mixin | 내용 |
  | base | 테두리 transparent, 트랜지션, 포커스 링, <a>로 출력될 때 필요한 리셋: text-decoration none, cursor pointer |
  | vars($name, $values) | 공통 기본값 map과 $values를 합쳐 --{$name}-{키} 변수로 출력 |
  | states($name, $target) | 기본, hover, active, disabled의 글자, 테두리, 배경, 아이콘 색 규칙, 대체값이 있는 변수 패턴, $target 기본값 'text', 글자 없는 CircleButton은 'icon', $target이 'text'이면 disabled-text-color gray 40 변수 선언 |
  | parts($name) | 아이콘 래퍼 색, 텍스트 래퍼 1줄 말줄임과 min-width 0 |
  | spin($name) | spinOnClick 아이콘 1회 회전, 회전 상태는 .icon.is-playing, 동작 줄이기 설정 시 생략, keyframes 포함, spin-duration 0.8s와 spin-easing cubic-bezier(0.22, 1, 0.36, 1) 변수 선언 |
  | pressed | 누름 상태 규칙, disabled 제외 |

  [공통 기본값 map]
  | 키 | 값 | 용도 |
  | icon-color | currentcolor | 글자색과 같은 아이콘 색 |
  | disabled-icon-color | gray 40 | 비활성 아이콘 색 |
  | border-color, bg-color | transparent | 테두리나 배경이 없는 버튼에서 변수가 비지 않게 함 |
  - 버튼 4종이 같은 값만 넣음, 그 외 값은 각 컴포넌트가 $values로 전달
  - 컴포넌트 map에는 공통 기본값과 다른 값만 넣음
- 컬러: 토큰 값만 사용, 직접 쓴 색상 코드 금지
- 폰트: 크기는 typo.$body, 굵기는 typo.$font-weight 토큰 사용
- 크기: Button만 size 옵션 s, m 사용, 그 외 버튼은 size 옵션 없이 크기 값을 변수로 관리
- 아이콘 크기: 최상위에서 --svg-icon-size를 각 버튼 아이콘 크기 변수로 지정
- 아이콘 색: 기본값은 글자색, 다른 색은 아이콘 색 변수로 지정
- 값: 테두리 1px를 제외하고 짝수 기준
- 아이콘: 이름을 받아 SvgIcon으로 출력

[변수 이름]
- 형식: --컴포넌트-상태-대상-속성, 최대 4단어
- 컴포넌트: 컴포넌트 이름을 소문자로 붙여 한 단어
- 상태: hover, active, disabled, selected 등, 없으면 생략
- 대상: text, icon, bg, border 등, 컴포넌트 자체면 생략
- 속성: color, size, gap, radius 등
- 선언 위치: 컴포넌트 최상위
- 커스텀: 추가 클래스에서 변수 값만 변경

[상태 색]
- 기본 상태는 시안 값 그대로
- hover, active, disabled에서 배경색은 바꾸지 않음, 테두리와 글자, 아이콘 색만 변경, CircleButton, TileButton은 hover, active 배경색 변경
- 아이콘 색 변수를 지정한 경우 hover, active에서 유지, disabled는 gray 40
- 명도 대비: 글자 4.5:1, 테두리와 아이콘 3:1, disabled는 제외

| 컴포넌트 | 기본: 시안 그대로 | hover | active | disabled |
| Button default | 배경 white, 테두리 gray 30, 글자 gray 90 | 테두리 gray 40 | 테두리 gray 50 | 테두리 gray 20, 글자 gray 40 |
| Button primary | 배경 white, 테두리, 글자 blue 70 | 테두리, 글자 blue 80 | 테두리, 글자 blue 90 | 테두리 gray 20, 글자 gray 40 |
| Button primaryText | 배경 white, 테두리 gray 30, 글자 blue 70 | 테두리 gray 40, 글자 blue 80 | 테두리 gray 50, 글자 blue 90 | 테두리 gray 20, 글자 gray 40 |
| TextButton | 배경 없음, 글자 blue 70 | 글자 blue 80 | 글자 blue 90 | 글자 gray 40 |
| CircleButton 테두리 있음 | 배경 white, 테두리 gray 30, 아이콘 gray 80 | 배경 gray 10, 테두리 gray 40, 아이콘 gray 90 | 배경 gray 20, 테두리 gray 50, 아이콘 gray 100 | 테두리 gray 20, 아이콘 gray 40 |
| CircleButton 테두리 없음 | 배경 white, 아이콘 gray 90 | 배경 gray 10, 아이콘 gray 100 | 배경 gray 20, 아이콘 gray 100 | 아이콘 gray 40 |
| TileButton | 배경 gray 10, 글자 gray 80 | 배경 fn.dim(50, gray 10), 글자 gray 90 | 배경 fn.dim(50, gray 10), 글자 gray 100 | 글자 gray 40 |

[Button 옵션 기준]
- 옵션 기본값: variant default, size m, capsule false, spinOnClick false
- data 속성: primary → data-variant="primary", primaryText → data-variant="primaryText", size s → data-size="s", capsule → data-shape="capsule", default와 size m은 출력 없음
- 기본, size m: 높이 48, 모서리 v.$radius 's', 좌우 여백 12, 아이콘 20, 글자 16 semibold, 간격 6
- size s: 높이 40, 좌우 여백 기본과 같은 12, 아이콘 18
- capsule: 모서리 v.$radius 'full'
- primaryText: 글자 변수만 primary 값 사용, 테두리는 default 값 유지
- 아이콘: iconLeft, iconRight로 받고, 둘 다 넣으면 양쪽 출력
- 글자 자리: 문자열 외에 요소도 받음, 주소 표시는 AddressText 컴포넌트에서 처리

[컴포넌트별 기준]
- Button: 더보기 간격 4는 검색 컴포넌트 작업 때 추가 클래스에서 --button-gap으로 지정
- Button: 권한 없음 주소 검색은 Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 아이콘 크기 22
- Button: 누름 상태에 transform: scale(var(--button-active-scale, 1)) 적용, 기본값 1로 다른 버튼은 변화 없음
- Button: 더보기는 검색 컴포넌트 작업 때 추가 클래스에서 --button-active-scale: 0.98 지정
- Button: spinOnClick이면 클릭 시 왼쪽 아이콘만 1회 회전, 시간과 곡선, 다시 클릭 동작은 CircleButton과 동일
- CircleButton: 아이콘 크기 24
- CircleButton: spinOnClick이면 클릭 시 아이콘만 0도에서 360도까지 1회 회전, 버튼은 고정
- CircleButton: 회전 시간 0.8초, 감속 곡선 cubic-bezier(0.22, 1, 0.36, 1)
- CircleButton: 회전 중 다시 클릭하면 처음부터 다시 회전

[아이콘]
- 원본 그대로 이동, 정리는 svgr 설정에서
- 아이콘 파일은 직접 수정 금지, 같은 이름 파일이 있으면 원본으로 교체
- 파일명: 아이콘 이름 뒤에 -line 또는 -fill, 예: search-line, my-location-line
- svgr 설정: icon 폴더 svg는 너비와 높이 제거, svg 태그의 class와 style 제거, 색을 currentColor로 변환
- svgr 설정 위치: next.config.ts와 .storybook/main.ts 두 곳에 같은 값
- map-pin-line: 아래 코드로 src/assets/images/icon/map-pin-line.svg 생성, 문구 그대로

<?xml version="1.0" encoding="utf-8"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg xmlns="http://www.w3.org/2000/svg" class="icon" style="width: 1em;height: 1em;vertical-align: middle;fill: #000000;overflow: hidden;" version="1.1" viewBox="0 0 1024 1024"><path d="M601.6 469.376a89.6 89.6 0 1 0-179.264 0 89.6 89.6 0 0 0 179.264 0z m76.8 0a166.4 166.4 0 1 1-332.8 0.128 166.4 166.4 0 0 1 332.8-0.128z" fill="#232323" /><path d="M512 89.6a379.84 379.84 0 0 1 372.416 453.824 379.712 379.712 0 0 1-103.872 194.368l-181.12 181.12a123.776 123.776 0 0 1-174.848 0l-181.12-181.12A379.776 379.776 0 0 1 512 89.6z m0 76.8a302.976 302.976 0 0 0-214.272 517.12l181.12 181.056 7.104 5.888a47.104 47.104 0 0 0 59.2-5.888l181.12-180.992A303.04 303.04 0 0 0 512 166.4z" fill="#232323" /></svg>

[SvgIcon]
- 크기: 상속 CSS 변수 --svg-icon-size 사용, 값이 없으면 16px
- size 옵션: 값을 넘긴 경우에만 인라인으로 --svg-icon-size 지정
- noShrink 옵션: flex 부모 안에서 줄어들지 않음, data-no-shrink로 출력

[굵기 토큰]
- 위치: src/styles/base/_typography.scss의 $font-weight
- 값: Pretendard 기준 regular 400, medium 500, semibold 600, bold 700
- 사용: typo mixin의 굵기 인수에 토큰 이름 전달, 예: typo.body('m', 'semibold')

[스토리]
- 컴포넌트마다 Button.stories.tsx 형식으로 작성, title "Components/컴포넌트명"
- 옵션은 Controls에서 선택 가능하게
- 기본값: 선택형 옵션과 boolean은 컴포넌트 기본값과 같은 값을 meta.args에 지정, 입력형 문자열은 제외
- hover, active, focus 상태는 storybook-addon-pseudo-states로 확인 가능하게
- 예시는 [시안 값] 표의 사용 버튼별로 작성
- 서울 구로구 ○○동 예시는 너비 제한 없이 시안 모양만 확인, 주소 말줄임은 AddressText 스토리에서 확인
- 더보기 예시는 스토리 전용 클래스로 --button-gap: 4, --button-active-scale: 0.98 지정
- 가격 새로고침, 이 위치에서 다시 찾기 예시는 spinOnClick 적용
- 말줄임 예시는 Button, TextButton을 160px 컨테이너에서 확인

[README]
- "4. 스토리 작성"에 [스토리]의 기본값 규칙 추가
- 그 외 README는 수정 금지

[중단 조건]
- 시안 값이 위 구분이나 기준과 다르면 해당 부분은 작성하지 말고 보고

[확인]
- 기존 Button default, primary와 TextButton, CircleButton, TileButton의 시안 값 일치 확인
- 얼럿 주소 검색 테두리 blue 70, 이 위치에서 다시 찾기 테두리 gray 30 확인
- Storybook Controls에서 컴포넌트 기본값이 선택 상태로 표시
- addon-a11y 위반 0건
- W3C CSS 검사 css3, css3svg 오류 0건
- pnpm build, pnpm lint, pnpm lint:css 통과

[결과]

컴포넌트별 시안 값과 토큰
| 버튼 | 컴포넌트 | 시안 값 | 적용 값, 토큰 |
| 얼럿 닫기 | Button default | 높이 48, 모서리 8, 테두리 #CED3DE, 배경 #FFFFFF, 글자 #1D232B 16px 600 | fn.rem(48), v.$radius 's' 6, color.$gray '30', color.$surface 'white', color.$gray '90', typo.$body 'm', typo.$font-weight 'semibold' |
| 얼럿 주소 검색 | Button primary | 높이 48, 모서리 8, 테두리와 글자 #1A73E8, 배경 #FFFFFF | color.$blue '70', color.$surface 'white' |
| 권한 없음 주소 검색 | Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 아이콘 크기 22 | 좌우 여백 12, 간격 6, 아이콘 22 currentColor | 좌우 여백 fn.rem(12) 시안 값 같음, fn.rem(6), 아이콘 크기는 Empty .button에서 --button-icon-size에 fn.rem(22) 지정, 아이콘 색은 글자색 color.$gray '90' |
| 더보기 | Button default, iconRight chevron-down-line | 너비 100%, 간격 4, 아이콘 20 | 너비는 사용하는 곳에서 지정, 간격은 추가 클래스에서 fn.rem(4), fn.rem(20) |
| 서울 구로구 ○○동 | Button default, size s, capsule | 높이 40, 테두리 #CED3DE, 글자 #1D232B, 간격 6, 아이콘 18 / 여백 왼쪽 12, 오른쪽 14 / 모서리 20 | fn.rem(40), color.$gray '30', color.$gray '90', fn.rem(6), fn.rem(18) / 여백 좌우 fn.rem(12) 시안 값 다름, 사용자 지정 12 / 모서리 v.$radius 'full' |
| 이 위치에서 다시 찾기 | Button primaryText, size s, capsule | 높이 40, 테두리 #CED3DE, 글자 #1A73E8, 간격 6, 아이콘 18 / 여백 왼쪽 12, 오른쪽 14 / 모서리 20 | fn.rem(40), color.$gray '30', color.$blue '70', fn.rem(6), fn.rem(18) / 여백 좌우 fn.rem(12) 시안 값 다름, 사용자 지정 12 / 모서리 v.$radius 'full' |
| 현재 위치로 찾기 | TextButton | 최소 높이 44, 간격 6, 배경 없음, 글자 #1A73E8 16px 600, 아이콘 20 | fn.rem(44), fn.rem(6), color.$blue '70', fn.rem(20) |
| 가격 새로고침 | CircleButton bordered, spinOnClick | 48, 테두리 #CED3DE, 배경 #FFFFFF, 아이콘 #455368 / 아이콘 크기 22 | fn.rem(48), v.$radius 'full', color.$gray '30', color.$surface 'white', color.$gray '80' / 아이콘 크기 fn.rem(24) |
| 현재 위치로 이동 | CircleButton | 48, 테두리 없음, 배경 #FFFFFF, 아이콘 #1D232B / 아이콘 크기 20 | fn.rem(48), color.$surface 'white', color.$gray '90' / 아이콘 크기 fn.rem(24) |
| 길찾기 | TileButton | 72, 모서리 12, 배경 #EDEEF3, 글자 #455368 16px 600, 간격 4, 아이콘 24 | fn.rem(72), v.$radius 'l', color.$gray '10', color.$gray '80', fn.rem(4), fn.rem(24) |

CSS 변수 목록
| 컴포넌트 | map 이름 | 변수 | 공통 기본값 |
| Button | $base, --button-active-scale은 추가 클래스에서 지정, disabled-text-color와 current-icon-color는 states mixin, spin 변수는 spin mixin에서 선언 | --button-height, --button-padding-x, --button-gap, --button-radius, --button-font-size, --button-icon-size, --button-text-color, --button-border-color, --button-bg-color, --button-hover-border-color, --button-active-border-color, --button-disabled-border-color, --button-active-scale, --button-disabled-text-color, --button-current-icon-color, --button-spin-duration, --button-spin-easing | --button-icon-color, --button-disabled-icon-color |
| Button primary | $variants 'primary' | --button-hover-text-color, --button-active-text-color, 글자와 테두리 변수 값 변경 | 없음 |
| Button primaryText | $variants 'primaryText' | --button-hover-text-color, --button-active-text-color, --button-text-color 값 변경 | 없음 |
| Button size s | $sizes 's' | --button-height, --button-icon-size 값 변경 | 없음 |
| Button capsule | $shapes 'capsule' | --button-radius 값 변경 | 없음 |
| TextButton | $base, disabled-text-color와 current-icon-color는 states mixin에서 선언 | --textbutton-min-height, --textbutton-gap, --textbutton-font-size, --textbutton-icon-size, --textbutton-text-color, --textbutton-hover-text-color, --textbutton-active-text-color, --textbutton-disabled-text-color, --textbutton-current-icon-color | --textbutton-icon-color, --textbutton-disabled-icon-color, --textbutton-border-color, --textbutton-bg-color |
| CircleButton | $base, spin 변수는 spin mixin에서 선언 | --circlebutton-size, --circlebutton-radius, --circlebutton-icon-size, --circlebutton-icon-color, --circlebutton-bg-color, --circlebutton-hover-bg-color, --circlebutton-hover-icon-color, --circlebutton-active-bg-color, --circlebutton-active-icon-color, --circlebutton-spin-duration, --circlebutton-spin-easing | --circlebutton-border-color, --circlebutton-disabled-icon-color |
| CircleButton 테두리 있음 | $variants 'bordered' | --circlebutton-border-color, --circlebutton-hover-border-color, --circlebutton-active-border-color, --circlebutton-disabled-border-color, --circlebutton-icon-color와 --circlebutton-hover-icon-color 값 변경 | 없음 |
| TileButton | $base, disabled-text-color와 current-icon-color는 states mixin에서 선언 | --tilebutton-size, --tilebutton-radius, --tilebutton-gap, --tilebutton-font-size, --tilebutton-icon-size, --tilebutton-text-color, --tilebutton-bg-color, --tilebutton-hover-bg-color, --tilebutton-hover-text-color, --tilebutton-active-bg-color, --tilebutton-active-text-color, --tilebutton-disabled-text-color, --tilebutton-current-icon-color | --tilebutton-icon-color, --tilebutton-disabled-icon-color, --tilebutton-border-color |
| 버튼 4종 공통 | 없음, 최상위에서 직접 선언 | --svg-icon-size: 각 컴포넌트의 icon-size 변수 | 없음 |

명도 대비
| 대상 | 기본 | hover | active | 기준 | 결과 |
| Button default 글자 gray 90, 배경 white | 15.82 | 15.82 | 15.82 | 4.5 | 통과 |
| Button primary 글자와 테두리 blue 70, 80, 90, 배경 white | 4.51 | 5.84 | 7.66 | 4.5 | 통과 |
| Button primaryText 글자와 아이콘 blue 70, 80, 90, 배경 white | 4.51 | 5.84 | 7.66 | 4.5 | 통과 |
| Button default, primaryText 테두리 gray 30, 40, 50, 배경 white | 1.50 | 2.10 | 3.04 | 3 | WCAG 1.4.11 대상 아님, 글자와 아이콘으로 식별 |
| 권한 없음 주소 검색 아이콘 gray 90, 배경 white | 15.82 | 15.82 | 15.82 | 3 | 통과 |
| TextButton 글자 blue 70, 80, 90, 배경 white | 4.51 | 5.84 | 7.66 | 4.5 | 통과 |
| CircleButton 테두리 있음 아이콘 gray 80, 90, 100, 배경 white, gray 10, gray 20 | 7.81 | 13.65 | 17.73 | 3 | 통과 |
| CircleButton 테두리 있음 테두리 gray 30, 40, 50 | 1.50 | 2.10 | 3.04 | 3 | WCAG 1.4.11 대상 아님, 글자와 아이콘으로 식별 |
| CircleButton 테두리 없음 아이콘 gray 90, 100, 100, 배경 white, gray 10, gray 20 | 15.82 | 18.12 | 17.73 | 3 | 통과 |
| TileButton 글자 gray 80, 90, 100, 배경 기본 gray 10, hover와 active 흰 배경 위 fn.dim(50, gray 10) | 6.74 | 14.71 | 19.53 | 4.5 | 통과 |

아이콘 목록
| 파일 | 원본 파일 | 사용 버튼 |
| chevron-down-line.svg | chevron-down-svgrepo-com.svg | 더보기, 서울 구로구 ○○동 |
| map-pin-line.svg | 지시문 SVG 코드 | 서울 구로구 ○○동 |
| my-location-line.svg | my-location-svgrepo-com.svg | 현재 위치로 찾기, 현재 위치로 이동 |
| refresh-line.svg | refresh-icon-svgrepo-com.svg | 가격 새로고침, 이 위치에서 다시 찾기 |
| send-line.svg | send-2-svgrepo-com.svg | 길찾기 |
| search-line.svg | 기존 파일 | 사용 버튼 없음, 권한 없음 주소 검색은 Button 미사용, Empty 안 별도 버튼 |

수정한 파일
| 파일 | 내용 |
| Button.tsx | variant primaryText, size, capsule, spinOnClick 추가, icon과 iconPosition을 iconLeft, iconRight로 변경, 옵션은 data-variant, data-size, data-shape로 출력, 회전 상태는 is-playing 클래스 |
| Button.module.scss | $base, $sizes, $variants, $shapes map으로 변수 선언, [data-variant='primary'], [data-variant='primaryText'], [data-size='s'], [data-shape='capsule'] 규칙 추가, 기본 모서리 v.$radius 's' 6, 모든 size 좌우 여백 fn.rem(12), 변수 출력, 상태 규칙, 아이콘과 텍스트 래퍼, 회전을 공통 mixin으로 교체, 스타일 규칙을 @layer ui로 이동 |
| Button.stories.tsx | 사용 버튼별 예시로 변경, 옵션 기본값 지정 |
| Button.stories.module.scss | 더보기 간격 추가 |
| TextButton.module.scss | 변수 출력, 상태 규칙, 아이콘과 텍스트 래퍼를 공통 mixin으로 교체, 스타일 규칙을 @layer ui로 이동 |
| TileButton.module.scss | hover, active 배경색 추가, 변수 출력, 상태 규칙, 아이콘과 텍스트 래퍼를 공통 mixin으로 교체, 스타일 규칙을 @layer ui로 이동 |
| CircleButton.module.scss | hover, active 배경색 추가, [data-bordered] 규칙에 $variants 'bordered' 출력, 변수 출력, 상태 규칙, 회전을 공통 mixin으로 교체, disabled 색은 disabled-icon-color만 참조, 스타일 규칙을 @layer ui로 이동 |
| CircleButton.tsx | SvgIcon에 noShrink 추가, 회전 상태는 is-playing 클래스 |
| CircleButton.stories.tsx | 회전 없는 가격 새로고침 예시 삭제 |
| _button.scss | 공통 기본값 map, vars, states, parts, spin mixin 추가, states에 $target 인수 추가, $target이 'text'일 때 disabled-text-color 선언, disabled 아이콘 색은 current-icon-color 변수, disabled 커서 default, spin 변수는 spin mixin에서 선언, 회전 상태는 .icon.is-playing, base에 <a> 출력 리셋, touch-action: manipulation, user-select: none과 주석 추가 |
| SvgIcon.module.scss | 스타일 규칙을 @layer ui로 이동 |
| global.scss | layer 순서 선언, 전역 스타일을 @layer reset으로 이동, button 규칙에 touch-action: manipulation, user-select: none과 주석 추가 |
| map-pin-line.svg | 새 아이콘 추가 |
| README.md | 스토리 기본값 규칙, 옵션, 상태 표시, CSS layer 기준 추가, global.scss 소스에 터치 동작 반영 |
| button.md | 지시문 교체, 결과 새로 작성, [공통 기준]에 글자 선택, 터치 동작 항목 추가 |

확인
| 항목 | 결과 |
| 시안 값 일치 | 색 모두 일치, 다른 크기 값은 위 표에 함께 표기 |
| 얼럿 주소 검색, 이 위치에서 다시 찾기 테두리 | blue 70, gray 30 |
| Controls 기본값 | variant default, size m 선택 상태 |
| addon-a11y, axe-core | 버튼 스토리 28개 위반 0건, Button 10개, TextButton 6개, CircleButton 6개, TileButton 6개 |
| pnpm build, pnpm lint, pnpm lint:css | 통과 |
| W3C CSS 검사 css3, css3svg | 로컬 css-validator, 버튼 4종 오류 0건 |
