버튼 컴포넌트 4종

[기준]
- 시안: docs/design/near-fuel-design.zip
- 토큰: src/styles/ 아래 color, typography, variables
- 규칙: .claude/rules/, README "11. 코딩 컨벤션"
- 위치: src/components/button/
- 우선순위: 기본 상태는 시안 값 그대로

[컴포넌트 구분]
| 컴포넌트 | 옵션 | 사용 버튼 |
| Button | variant: default, primary / icon / iconPosition: left, right | 더보기, 얼럿 닫기, 얼럿 주소 검색, 권한 없음 주소 검색 |
| TextButton | icon | 현재 위치로 찾기 |
| CircleButton | bordered / icon / spinOnClick | 새로고침, 내 위치 |
| TileButton | icon | 길찾기 |

[공통 기준]
- 태그: 링크 주소가 있으면 <a>, 없으면 <button type="button">
- 새 창: rel="noopener noreferrer", 안내 문구는 aria-label이 있으면 aria-label 끝에, 없으면 .sr-only
- aria: 글자 없는 버튼은 aria-label 필수, 아이콘은 aria-hidden
- 웹 접근성: WCAG 2.2 AA, 시맨틱 태그
- 구조: 버튼 내부 아이콘과 텍스트는 각각 래퍼로 감쌈
- 아이콘 래퍼: SvgIcon의 span으로 대체, aria-hidden="true", flex-shrink: 0
- 텍스트 래퍼: mx.ellipsis-single로 1줄 말줄임, min-width: 0
- 말줄임 너비: Button, TextButton 최상위에 max-width: 100%
- 상태: hover, active, disabled 기본 적용, 트랜지션 적용
- 트랜지션 대상: color, background-color, border-color, transform
- 상태 규칙: 기본 규칙에 대체값이 있는 변수로 작성, 예: color: var(--button-hover-text-color, var(--button-text-color))
- 옵션: .primary, [data-bordered]는 변수 값만 선언하고 상태 규칙은 작성하지 않음
- 동작 줄이기: prefers-reduced-motion: reduce이면 회전과 크기 변화 생략
- 그림자: box-shadow 사용 금지
- 테두리: 크기 차이 방지를 위해 테두리 없는 버튼도 1px solid transparent 적용, 색만 변경
- 클래스: 최상위에만 className으로 추가 클래스 전달
- 커스텀: 색, 크기는 최상위에 CSS 변수로 선언, 추가 클래스에서 변수 값만 변경
- 컬러: 토큰 값만 사용, 직접 쓴 색상 코드 금지
- 폰트: 크기는 typo.$body, 굵기는 typo.$font-weight 토큰 사용
- 크기: size 옵션은 만들지 않고, 크기 값은 변수로 관리
- 아이콘 크기: 최상위에서 --svg-icon-size를 각 버튼 아이콘 크기 변수로 지정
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
- hover, active, disabled에서 배경색은 바꾸지 않음, 테두리와 글자, 아이콘 색만 변경
- 명도 대비: 글자 4.5:1, 테두리와 아이콘 3:1, disabled는 제외

| 컴포넌트 | 기본: 시안 그대로 | hover | active | disabled |
| Button 기본 | 배경 white, 테두리 gray 30, 글자 gray 90 | 테두리 gray 40 | 테두리 gray 50 | 테두리 gray 20, 글자 gray 40 |
| Button 강조 | 배경 white, 테두리, 글자 blue 70 | 테두리, 글자 blue 80 | 테두리, 글자 blue 90 | 테두리 gray 20, 글자 gray 40 |
| TextButton | 배경 없음, 글자 blue 70 | 글자 blue 80 | 글자 blue 90 | 글자 gray 40 |
| CircleButton 테두리 있음 | 배경 white, 테두리 gray 30, 아이콘 gray 80 | 테두리 gray 40, 아이콘 gray 90 | 테두리 gray 50, 아이콘 gray 100 | 테두리 gray 20, 아이콘 gray 40 |
| CircleButton 테두리 없음 | 배경 white, 아이콘 gray 90 | 아이콘 gray 100 | 아이콘 gray 100 | 아이콘 gray 40 |
| TileButton | 배경 gray 10, 글자 gray 80 | 글자 gray 90 | 글자 gray 100 | 글자 gray 40 |

[컴포넌트별 기준]
- Button: 기본 간격 6 유지, 더보기 간격 4는 검색 컴포넌트 작업 때 --button-gap으로 지정
- Button: 누름 상태에 transform: scale(var(--button-active-scale, 1)) 적용, 기본값 1로 다른 버튼은 변화 없음
- Button: 더보기는 검색 컴포넌트 작업 때 추가 클래스에서 --button-active-scale: 0.98 지정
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

[SvgIcon]
- 크기: 상속 CSS 변수 --svg-icon-size 사용, 값이 없으면 16px
- size 옵션: 값을 넘긴 경우에만 인라인으로 --svg-icon-size 지정

[굵기 토큰]
- 위치: src/styles/base/_typography.scss의 $font-weight
- 값: Pretendard 기준 regular 400, medium 500, semibold 600, bold 700
- 사용: typo mixin의 굵기 인수에 토큰 이름 전달, 예: typo.body('m', 'semibold')

[스토리]
- 컴포넌트마다 Button.stories.tsx 형식으로 작성, title "Components/컴포넌트명"
- 옵션은 Controls에서 선택 가능하게
- hover, active, focus 상태는 storybook-addon-pseudo-states로 확인 가능하게
- Button 더보기 예시는 스토리 전용 클래스로 --button-active-scale: 0.98 지정
- CircleButton 새로고침 예시는 spinOnClick 적용
- 말줄임 예시는 160px 컨테이너에서 확인
- 임시 스토리 src/stories/placeholder/Button.stories.tsx 삭제, components.ts의 Button 항목 삭제

[README]
- 폴더 구조에 docs/ 추가, 하위 design/ "시안 내보내기 파일", instructions/ "작업 지시문"
- svgr 설정 소스와 svg 파일 위치 표 설명 갱신
- SVG 컴포넌트 항목의 SvgIcon 소스와 사용법 갱신
- SCSS 항목과 Foundation Typography 스토리에 굵기 토큰 추가

[중단 조건]
- 시안 값이 위 구분이나 기준과 다르면 해당 부분은 작성하지 말고 보고

[확인]
- addon-a11y 위반 0건
- W3C CSS 검사 css3, css3svg 오류 0건
- pnpm build, pnpm lint, pnpm lint:css 통과

[결과]

컴포넌트별 시안 값과 토큰
| 버튼 | 컴포넌트 | 시안 값 | 토큰 |
| 얼럿 닫기 | Button 기본 | 높이 48, radius 8, 테두리 #CED3DE, 배경 #FFFFFF, 글자 #1D232B 16px 600 | fn.rem(48), v.$radius 'm', color.$gray '30', color.$surface 'white', color.$gray '90', typo.$body 'm', typo.$font-weight 'semibold' |
| 얼럿 주소 검색 | Button 강조 | 높이 48, radius 8, 테두리와 글자 #1A73E8, 배경 #FFFFFF | color.$blue '70', color.$surface 'white' |
| 권한 없음 주소 검색 | Button 기본, 아이콘 왼쪽 | 좌우 여백 20, 간격 6, 아이콘 20 search-line #5A6B87 | fn.rem(20), fn.rem(6), fn.rem(20) |
| 더보기 | Button 기본, 아이콘 오른쪽 | 너비 100%, 간격 4, 아이콘 20 chevron-down-line | fn.rem(20) |
| 현재 위치로 찾기 | TextButton | 최소 높이 44, 간격 6, 배경 없음, 글자 #1A73E8 16px 600, 아이콘 20 | fn.rem(44), fn.rem(6), color.$blue '70', fn.rem(20) |
| 가격 새로고침 | CircleButton 테두리 있음 | 48, 테두리 #CED3DE, 배경 #FFFFFF, 아이콘 #455368 22 | fn.rem(48), v.$radius 'full', color.$gray '30', color.$surface 'white', color.$gray '80', fn.rem(24) |
| 현재 위치로 이동 | CircleButton 테두리 없음 | 48, 배경 #FFFFFF, 아이콘 #1D232B 20 | fn.rem(48), color.$surface 'white', color.$gray '90', fn.rem(24) |
| 길찾기 | TileButton | 72, radius 12, 배경 #EDEEF3, 글자 #455368 16px 600, 간격 4, 아이콘 24 | fn.rem(72), v.$radius 'l', color.$gray '10', color.$gray '80', fn.rem(4), fn.rem(24) |

CSS 변수 목록
| 컴포넌트 | 변수 |
| Button | --button-height, --button-padding-x, --button-gap, --button-radius, --button-font-size, --button-icon-size, --button-icon-color, --button-text-color, --button-border-color, --button-bg-color, --button-hover-border-color, --button-active-border-color, --button-disabled-text-color, --button-disabled-border-color, --button-active-scale |
| Button 강조 | --button-hover-text-color, --button-active-text-color, 그 외 색 변수 값 변경 |
| TextButton | --textbutton-min-height, --textbutton-gap, --textbutton-font-size, --textbutton-icon-size, --textbutton-icon-color, --textbutton-text-color, --textbutton-hover-text-color, --textbutton-active-text-color, --textbutton-disabled-text-color |
| CircleButton | --circlebutton-size, --circlebutton-radius, --circlebutton-icon-size, --circlebutton-icon-color, --circlebutton-bg-color, --circlebutton-hover-icon-color, --circlebutton-active-icon-color, --circlebutton-disabled-icon-color, --circlebutton-spin-duration, --circlebutton-spin-easing |
| CircleButton 테두리 있음 | --circlebutton-border-color, --circlebutton-hover-border-color, --circlebutton-active-border-color, --circlebutton-disabled-border-color, --circlebutton-icon-color와 --circlebutton-hover-icon-color 값 변경 |
| TileButton | --tilebutton-size, --tilebutton-radius, --tilebutton-gap, --tilebutton-font-size, --tilebutton-icon-size, --tilebutton-icon-color, --tilebutton-text-color, --tilebutton-bg-color, --tilebutton-hover-text-color, --tilebutton-active-text-color, --tilebutton-disabled-text-color |
| 버튼 4종 공통 | --svg-icon-size: 각 컴포넌트의 icon-size 변수 |

명도 대비
| 대상 | 기본 | hover | active | 기준 | 결과 |
| Button 기본 글자 gray 90, 배경 white | 15.82 | 15.82 | 15.82 | 4.5 | 통과 |
| Button 기본 테두리 gray 30, 40, 50, 배경 white | 1.50 | 2.10 | 3.04 | 3 | WCAG 1.4.11 대상 아님, 글자와 아이콘으로 식별 |
| Button 강조 글자와 테두리 blue 70, 80, 90, 배경 white | 4.51 | 5.84 | 7.66 | 4.5 | 통과 |
| TextButton 글자 blue 70, 80, 90, 배경 white | 4.51 | 5.84 | 7.66 | 4.5 | 통과 |
| CircleButton 테두리 있음 아이콘 gray 80, 90, 100 | 7.81 | 15.82 | 21.00 | 3 | 통과 |
| CircleButton 테두리 있음 테두리 gray 30, 40, 50 | 1.50 | 2.10 | 3.04 | 3 | WCAG 1.4.11 대상 아님, 글자와 아이콘으로 식별 |
| CircleButton 테두리 없음 아이콘 gray 90, 100, 100 | 15.82 | 21.00 | 21.00 | 3 | 통과 |
| TileButton 글자 gray 80, 90, 100, 배경 gray 10 | 6.74 | 13.65 | 18.12 | 4.5 | 통과 |

아이콘 목록
| 파일 | 원본 파일 | 사용 버튼 |
| chevron-down-line.svg | chevron-down-svgrepo-com.svg | 더보기 |
| my-location-line.svg | my-location-svgrepo-com.svg | 현재 위치로 찾기, 현재 위치로 이동 |
| refresh-line.svg | refresh-icon-svgrepo-com.svg | 가격 새로고침 |
| send-line.svg | send-2-svgrepo-com.svg | 길찾기 |
| search-line.svg | 기존 파일 | 권한 없음 주소 검색 |
