[공통]
- 공통 기준: .claude/rules/component.md
- 색: #1D232B gray 90, #5A6B87 gray 70, #6A7690 gray 60, #EDEEF3 gray 10, #1A73E8 blue 70
- 임시 스토리: 이번에 만드는 컴포넌트의 src/stories/placeholder 스토리와 components.ts 항목 삭제, 대상 RadiusSelect, Empty, Error, PageTitle, UpdateInfo
- README 11.1 변수 표: RadiusSelect radiusselect 행은 Select select로 변경, Error 행이 있으면 삭제

[1. Select]
위치: src/components/select/Select.tsx, Select.module.scss, Select.stories.tsx
layer: @layer ui

아이콘 파일, src/assets/images/icon/에 생성, 문구 그대로
chevron-down-bold.svg
check-bold.svg

props
| prop | 내용 |
| label | 선택 항목 이름, 예: 반경 |
| options | { value: string, label: string } 배열 |
| value | 선택한 option value |
| onChange | (value: string) => void |
| className | 최상위 추가 클래스 |

구조와 접근성, WAI-ARIA APG Select-Only Combobox 기준
- 래퍼: div, position relative, display inline-block, vertical-align middle
- 트리거: button type="button" role="combobox", aria-haspopup="listbox", aria-expanded, aria-controls, 열림 중 aria-activedescendant
- 트리거 aria-label: "{label} {선택 option label}, {label} 변경", 예: 반경 3km, 반경 변경
- 목록: ul role="listbox", aria-label은 label 값, 항목 li role="option", aria-selected, id는 useId로 생성
- 포커스: 열림 중에도 트리거에 유지, 목록 항목은 포커스 받지 않음

키보드
| 키 | 닫힘 | 열림 |
| Enter, Space | 열기 | 커서 항목 선택 후 닫기 |
| ArrowDown, ArrowUp | 열기 | 커서 이동, 끝에서 멈춤 |
| Alt+ArrowDown | 열기 | 없음 |
| Alt+ArrowUp | 없음 | 커서 항목 선택 후 닫기 |
| Home, End | 열고 처음, 마지막 항목에 커서 | 처음, 마지막 항목에 커서 |
| Escape | 없음 | 선택 변경 없이 닫기 |
| Tab | 기본 이동 | 커서 항목 선택 후 닫기, 기본 포커스 이동 |
| 글자 입력 | 열고 해당 글자로 시작하는 항목에 커서 | 해당 글자로 시작하는 항목에 커서 |
- 열 때 커서는 선택한 항목
- 마우스: 트리거 클릭 시 열기와 닫기, 항목 클릭 시 선택 후 닫기, 바깥 pointerdown 시 선택 변경 없이 닫기
- 닫힌 뒤 포커스는 트리거, 바깥 클릭으로 닫힌 경우는 클릭한 곳

시안 값, V2GasRadius
| 대상 | 값 |
| 트리거 | 글자 부모 상속, 글자색 blue 70, 배경 없음, 테두리 없음, 줄 높이 1, 여백 7 0, 바깥 여백 없음, 최소 높이 44, 세로 가운데, 간격 2, cursor pointer, 밑줄은 text-decoration 없이 선택 항목 글자 span position relative와 ::after position absolute, 두께 3, 위치 글자 기준선 아래 7, 색 currentColor, 너비 글자 span 너비, 화살표 밑 밑줄 없음, 줄 높이, 여백, 바깥 여백, 밑줄은 시안 값 다름, 사용자 지정 |
| 트리거 화살표 | chevron-down-bold 22, 글자색, 열림 시 180도 회전 |
| 목록 | 위치 래퍼 왼쪽 0, 트리거 글자 시작점과 같은 위치, 래퍼 아래 100%와 --select-list-offset, 기본 -2.67, 시안 V2GasRadius 트리거 상자 아래 끝과 열린 목록 위쪽 거리 Chromium 112 측정값, Select 단독과 PageTitle 안 같은 값, 너비 108, 테두리 2px blue 70, 모서리 16, 배경 white, overflow hidden, 여백 0 |
| 목록 z-index | 2000, 지도 위 버튼 1900보다 위, 얼럿 3000보다 아래 |
| 항목 | 22 700 고정, 줄 높이 1, 여백 13 14, 최소 높이 48, 두 번째 항목부터 구분선 1px 포함 최소 높이 49, 한 줄 항목 목록 높이 150, flex, 세로 가운데, 양 끝 정렬, 글자 gray 90, cursor pointer, 글자가 항목 너비보다 길면 word-break keep-all로 줄바꿈, 줄바꿈 시 항목 높이 증가, 체크 아이콘 줄어들지 않음, 체크 세로 위치 항목 가운데, 줄 높이와 위아래 여백은 시안 값 다름, 사용자 지정 |
| 항목 구분선 | 두 번째 항목부터 위쪽 1px gray 10 |
| 선택 항목 | 글자 blue 70, 오른쪽 check-bold 22 글자색, flex none, 글자와 체크 간격 4 사용자 지정, 3km 오른쪽 여백 9.79 사용자 결정으로 유지 |
| 커서 항목 | 마우스로 열면 배경 없음, 키보드로 열거나 키보드로 커서를 옮기면 배경 gray 10, 마우스 hover 배경 gray 10, hover는 mx.hover-only, aria-activedescendant는 표시와 관계없이 커서 항목 |
| 포커스 | 트리거에 mx.focus-ring 기본값 |
- 글자 세로 위치: 줄 높이 1, 위아래 패딩 13, 시안 text-box 값과 다른 위치는 사용자 결정
- 열림: 목록이 위에서 아래로 펼쳐짐, clip-path inset(0 0 100% 0)에서 inset(0)으로 0.2s, 닫힘은 반대 방향 0.2s 후 숨김
- 화살표 회전 0.2s
- 동작 줄이기: prefers-reduced-motion: reduce이면 펼침, 접힘, 회전 애니메이션 없이 바로 표시
- 시안에 없는 트리거 hover, active 상태 없음

스토리
- title "Components/Select", layout centered
- 기본 예시 하나, Select만 표시, 부모 div 스토리 전용 클래스로 typo.title('m') 글자 속성 지정, label 반경, options 1km, 2km, 3km, value 3km, 선택 시 Controls value 연동

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 래퍼 | span, position relative, display inline-block, vertical-align middle | div, position relative, display inline-block, vertical-align middle |
| 트리거 | font inherit, letter-spacing inherit, 글자 #1A73E8, 배경 none, 테두리 0, 여백 0 2px, 바깥 여백 -6px 0, 최소 높이 44, display inline-flex, 세로 가운데, 간격 2, vertical-align middle, cursor pointer, 밑줄 두께 3, 밑줄 간격 5 | global.scss button 규칙의 글자 상속, 배경 none, 테두리 0, cursor pointer, mx.flex(flex, row, center), color.$blue '70', line-height var(--select-line-height) 1, padding var(--select-padding-y) fn.rem(7) 0, 바깥 여백 없음, min-height fn.rem(44), gap fn.rem(2), 밑줄은 글자 span .label position relative, ::after position absolute, top calc(var(--select-underline-baseline) 0.7em + var(--select-underline-offset) fn.rem(7)), left 0, width 100%, height var(--select-underline-thickness) fn.rem(3), content '', background-color currentcolor, 줄 높이, 여백, 바깥 여백, 밑줄 시안 값 다름, 사용자 지정 |
| 트리거 화살표 | chevron 22, stroke #1A73E8, 열림 화면에서 회전 없음 | SvgIcon chevron-down-bold, fn.rem(22), currentColor, noShrink, 열림 시 rotate(180deg) |
| 목록 | left 2, top 100%, 너비 108, 여백 0, overflow hidden, 테두리 2px #1A73E8, 모서리 16, 배경 #FFFFFF, z-index 3000, 열린 목록 위쪽 트리거 상자 아래 끝 기준 Chromium 112 -2.672 | left 0, 트리거 여백 0으로 트리거 글자 시작점과 같은 위치, top calc(100% + var(--select-list-offset)), 기본 fn.rem(-2.67), Select 단독과 PageTitle 안 같은 값, fn.rem(108), global.scss 여백 0과 list-style none, overflow hidden, fn.rem(2) solid color.$blue '70', v.$radius 'xl', color.$surface 'white', z-index 2000 |
| 목록 글자 | Black Han Sans, letter-spacing -0.5px, line-height normal | .list에 typo.title('xs'), 너비 360, 768, 1024, 1280 모두 22px 700 고정, fonts.$family-aggro, letter-spacing -0.017em, 항목 line-height var(--select-line-height) 1 |
| 항목 | content-box 높이 48, 여백 0 14px, flex, 세로 가운데, 양 끝 정렬, 22px 700, 글자 #1D232B, cursor pointer | min-height var(--select-option-min-height) fn.rem(48), 두 번째 항목부터 & + & min-height calc(var(--select-option-min-height) + var(--select-divider-width)) 49, padding var(--select-option-padding-y) fn.rem(13) var(--select-option-padding-x) fn.rem(14), line-height 1, 한 줄 항목 48, 49, 49, 목록 높이 150, mx.flex(flex, row, center, space-between), word-break keep-all, 줄바꿈 시 항목 높이 증가, 체크 SvgIcon noShrink로 flex-shrink 0, 22 700 고정, color.$gray '90', cursor pointer, 줄 높이 1과 위아래 여백 13 시안 값 다름, 사용자 지정 |
| 항목 글자 세로 위치 | span text-box: trim-both cap alphabetic | line-height 1과 위아래 여백 fn.rem(13)으로 줄 상자 세로 가운데 |
| 항목 구분선 | 두 번째 항목부터 border-top 1px #EDEEF3 | & + & border-top 1px color.$gray '10' |
| 선택 항목 | 글자 #1A73E8, 체크 22, gap 없음, 양 끝 정렬로 3km 글자와 체크 간격 Chromium 112 4.96 | color.$blue '70', SvgIcon check-bold fn.rem(22), currentColor, noShrink, 글자와 체크 간격 gap var(--select-option-gap) fn.rem(4) 시안 값 다름, 사용자 지정 4, 양 끝 정렬 유지, 3km 선택 시 글자 54.21, 간격 4, 체크 22 합계 80.21로 항목 내용 너비 76 초과, 오른쪽 여백 14 중 9.79 남음, 사용자 결정으로 유지 |
| 커서 항목 | 열림 화면에서 배경 없음 | 마우스로 열면 is-active 없음, 키보드로 열거나 키보드로 커서를 옮기면 is-active 배경 color.$gray '10', mx.hover-only 같은 배경 |
| 포커스 | 없음 | 트리거 mx.focus-ring 기본값 |
| 열림, 닫힘 | 없음 | clip-path inset(0 0 100% 0)과 inset(0), visibility, 0.2s, prefers-reduced-motion: no-preference 안에서만 transition |
| 화살표 회전 | 시안 회전 없음 | 적용 180도 회전, 지시 기준, transform 0.2s, prefers-reduced-motion: no-preference 안에서만 transition |

너비별 글자 실측, Chromium 112 Storybook
| 너비 | typo.title('xs') | typo.title('m') | 기본 스토리 트리거 변경 전 | 기본 스토리 트리거 | PageTitle 트리거 | 목록 항목 | 항목 높이, 목록 높이, 체크 |
| 360 | 22px 700, 26.84px, -0.374px | 30px 700, 36.6px, -0.51px | 16px 400, Pretendard | 30px 700 | 30px 700 | 22px 700 | 48, 49, 49, 150, 22 |
| 768 | 22px 700, 26.84px, -0.374px | 30px 700, 36.6px, -0.51px | 16px 400, Pretendard | 30px 700 | 30px 700 | 22px 700 | 48, 49, 49, 150, 22 |
| 1024 | 22px 700, 26.84px, -0.374px | 30px 700, 36.6px, -0.51px | 16px 400, Pretendard | 30px 700 | 30px 700 | 22px 700 | 48, 49, 49, 150, 22 |
| 1280 | 22px 700, 26.84px, -0.374px | 30px 700, 36.6px, -0.51px | 16px 400, Pretendard | 30px 700 | 30px 700 | 22px 700 | 48, 49, 49, 150, 22 |
- typo.title()은 너비별 값 변경 없음, typo.title('xs')는 모든 너비 22로 목록 항목 코드 변경 없음
- 기본 스토리 트리거는 스토리 전용 typo.title('m') 클래스 안 배치로 PageTitle 트리거와 같은 30px 700

CSS 변수 목록
| 구분 | 변수 |
| 트리거 | --select-min-height, --select-padding-y, --select-gap, --select-icon-size, --select-line-height, --select-text-color, --select-underline-thickness, --select-underline-baseline, --select-underline-offset, --select-opened-icon-rotate |
| 목록 | --select-list-offset 기본 fn.rem(-2.67), --select-list-width, --select-list-border-width, --select-list-border-color, --select-list-radius, --select-list-bg-color, --select-list-z-index |
| 항목 | --select-line-height 트리거와 같이 사용, --select-option-min-height, --select-option-padding-y, --select-option-padding-x, --select-option-gap, --select-option-text-color, --select-divider-width, --select-divider-color, --select-active-bg-color, --select-selected-text-color |
| 동작 | --select-duration |
| SvgIcon | --svg-icon-size에 --select-icon-size 지정 |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 트리거 글자 blue 70, 배경 white | 4.51 | 4.5 | 통과 |
| 제목 안 트리거 글자 blue 70, 시안 화면 배경 gray 20 | 3.8 | 3, 30px 700 큰 글자 | 통과 |
| 트리거 화살표 blue 70, 배경 white와 gray 20 | 4.51, 3.8 | 3 | 통과 |
| 목록 테두리 blue 70, 배경 white와 gray 20 | 4.51, 3.8 | 3 | 통과 |
| 항목 글자 gray 90, 배경 white | 15.82 | 3, 22px 700 큰 글자 | 통과 |
| 커서 항목 글자 gray 90, 배경 gray 10 | 13.65 | 3 | 통과 |
| 선택 항목 글자 blue 70, 배경 white | 4.51 | 3 | 통과 |
| 커서 선택 항목 글자 blue 70, 배경 gray 10 | 3.89 | 3 | 통과 |
| 체크 아이콘 blue 70, 배경 white와 gray 10 | 4.51, 3.89 | 3 | 통과 |
| 포커스 링 blue 70, 배경 white와 gray 20 | 4.51, 3.8 | 3 | 통과 |
| 구분선 gray 10, 배경 white | 1.16 | 3 | WCAG 1.4.11 대상 아님, 항목 글자로 식별 |

추가한 파일
| 파일 | 내용 |
| select.md | 지시문, 결과 |
| Select.tsx, Select.module.scss | 선택 목록 컴포넌트, 스타일 |
| Select.stories.tsx, Select.stories.module.scss | 기본 예시 하나, Select만 표시, 부모 div 스토리 전용 클래스로 typo.title('m') 글자 속성 지정 |
| icon/chevron-down-bold.svg, check-bold.svg | 아이콘, 지시문 코드 그대로 |

수정한 파일
| 파일 | 내용 |
| components.ts | 임시 스토리의 RadiusSelect 항목 삭제 |
| 임시 스토리 RadiusSelect.stories.tsx | 삭제 |
| eslint.config.mjs | 제외 목록에 storybook-static 추가 |
| README.md | 폴더 구조에 select/ 추가, 11.1 변수 표 RadiusSelect radiusselect 행을 Select select로 변경, 11.3 layer 표 ui에 Select 추가, 8.11.3 eslint.config.mjs 소스에 storybook-static 제외 추가 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Playwright 1.32.3의 Chromium 112, WebKit 16.4, 글자 세로 위치 기준은 text-box 지원 Chrome 159의 시안 렌더링 |
| pnpm build, pnpm lint:css, tsc | 통과 |
| pnpm lint | 통과, eslint.config.mjs 제외 목록에 storybook-static 추가 후 오류와 경고 0건 |
| W3C CSS 검사 | 로컬 css-validator, Storybook 빌드 CSS 20개와 Next 빌드 CSS 1개 재실행, 기본 프로필 CSS Level 3 + SVG 오류 0건, CSS Level 3 프로필은 Select CSS .label과 .arrow pointer-events 2건, .list clip-path 2건, 기존 Alert CSS pointer-events 1건 |
| W3C HTML 검사 | 로컬 vnu, 44 상자 구조 변경 후 임시 페이지 오류 0건, 경고 0건, 래퍼 div 하위 ul, PageTitle 제목 div 하위 role="listbox", 트리거 button 하위 글자 span |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 79개 위반 0건, Select 1개 스토리 너비 360, 1280 모두 0건 |
| README 소스 | 소스 블록 19개 일치, 8.11.3 eslint.config.mjs 소스 갱신 |
| 시안 값 같음 | 래퍼, 최소 높이 44, 세로 가운데, 간격 2, 글자색, 밑줄 두께 3, 화살표 22, 열린 목록 위쪽 트리거 상자 아래 끝 기준 Chromium 112 -2.672, 목록 왼쪽 트리거 글자 시작점, 너비, 테두리, 모서리, 배경, 항목 좌우 여백 14, 양 끝 정렬, 22px 700, 구분선, 선택 항목 글자색, 체크 22, 항목 높이 48, 49, 49, 목록 높이 150, 마우스로 열 때 선택 항목 배경 없음 |
| 체크 아이콘 | check-bold.svg와 시안 V2GasRadius 체크 모두 path M4.5 10.5L9.5 16.5L19.5 6.5, stroke-width 3.75, viewBox 0 0 24 24로 같음, 파일 변경 없음 |
| 목록 위치 차이 원인 | 시안 목록 위쪽은 트리거가 아닌 래퍼 줄 상자 아래 끝 기준이고 트리거는 바깥 여백 -6으로 래퍼 줄 상자 밖까지 그려져 열린 목록 위쪽이 트리거 상자 아래 끝보다 Chromium 112 2.672 위, 적용 트리거는 바깥 여백 없는 44 상자 |
| 목록 위치 수정 방법 | code.md inline-flex 금지 유지, .list top calc(100% + var(--select-list-offset)), Select 기본 --select-list-offset fn.rem(-2.67), 시안 V2GasRadius 트리거 상자 아래 끝과 열린 목록 위쪽 거리 Chromium 112 측정값 -2.672, Select 단독과 PageTitle 안 같은 값, PageTitle 개별 지정 없음 |
| 목록 위치 확인 | Chromium 112 Storybook Select 기본 스토리와 PageTitle 3개 스토리, 임시 페이지 Select 단독과 PageTitle 모두 목록 위쪽 트리거 상자 아래 끝 기준 -2.672로 시안과 같음, 목록 왼쪽 트리거 글자 시작점과 같음 |
| 목록 위치 WebKit 16.4 | 임시 페이지 Select 단독과 PageTitle 모두 트리거 상자 아래 끝 기준 -2.672, 왼쪽 0으로 Chromium 112와 같음, 시안 WebKit 16.4는 래퍼 줄 상자 기준이라 -4 |
| 시안 값 다름 | 트리거 상자, 시안 inline-flex, 여백 0 2, 바깥 여백 -6 0, 줄 높이 상속, 적용 mx.flex, 여백 7 0, 바깥 여백 없음, 줄 높이 1, 높이 44, 사용자 지정 |
| 시안 값 다름 | 트리거 밑줄, 시안 text-decoration underline 두께 3, 간격 5, 적용 글자 span ::after 두께 3, 글자 기준선 아래 7, 글자 span 너비, 사용자 지정 |
| 시안 값 다름 | 화살표, 시안 열림 화면 회전 없음, 지시 기준 열림 시 180도 회전 |
| 시안 값 다름 | 목록 z-index, 시안 3000, 지시 기준 2000 |
| 시안 값 다름 | 목록 글자, 시안 Black Han Sans, letter-spacing -0.5px, line-height normal, 지시 기준 typo.title('xs') 22 700 고정, 항목 줄 높이 1 사용자 지정 |
| 시안 값 다름 | 항목 위아래 여백, 시안 0, 적용 사용자 지정 13 |
| 시안 값 다름 | 글자 세로 위치, 시안 text-box 기준 글자 위쪽 15.5, 15, 15.5, 적용 Chromium 112와 WebKit 16.4 모두 글자 잉크 위쪽 12.5, 12, 12, 아래쪽 17.5, 17.5, 17, 잉크 가운데가 항목 내용 가운데보다 2.5, 2.75, 2.5 위, 사용자 결정으로 유지 |
| 시안 값 다름 | 선택 항목 글자와 체크 간격, 시안 gap 없이 양 끝 정렬 3km 기준 Chromium 112 4.96, WebKit 16.4 1.97, 사용자 지정 4 |
| 선택 항목 간격 | 3km 선택 시 글자와 체크 간격 Chromium 112 4, WebKit 16.4 4.01, Select 단독과 PageTitle 안 같음, 항목 높이 48, 49, 49, 목록 높이 150 유지 |
| 선택 항목 체크 위치 | aggro 3km 글자 54.21, 간격 4, 체크 22 합계 80.21이 항목 내용 너비 76보다 커 체크 오른쪽 끝이 내용 영역 밖 4.21, 오른쪽 여백 14 중 9.79 남음, 시안은 글자 49.04와 체크 22 합계 71.04로 체크 오른쪽 끝이 내용 영역 끝과 같음 |
| 항목 최소 높이 | Chromium 112와 WebKit 16.4 모두 Select 단독과 PageTitle 안 항목 min-height 48, 49, 49, 높이 48, 49, 49, 목록 높이 150 유지 |
| 두 줄 항목 | 임시 예시 항목 1km, 아주 먼 선택, 아주 먼 곳, Chromium 112와 WebKit 16.4 모두 아주 먼은 "아주"와 "먼", 아주 먼 곳은 "아주 먼"과 "곳"으로 공백 위치에서 2줄, 줄 높이 22, 두 줄 항목 내용 높이 44, 구분선 포함 높이 71, 목록 높이 194, 체크 22x22, flex-shrink 0, 체크 가운데와 항목 내용 가운데 차이 0, 예시는 확인 후 삭제 |
| 두 줄 항목 글자 겹침 | Chromium 112와 WebKit 16.4 모두 화면 배율 2에서 줄별 글자만 표시한 캡처 비교로 위아래 줄 글자 겹침 화소 0, 윗줄 글자 아래 끝과 아랫줄 글자 위 끝 간격 2 |
| 시안 값 다름 | 키보드 커서, 시안 없음, 지시 기준 키보드로 열거나 키보드로 커서를 옮기면 커서 배경 gray 10 |
| 시안 값 다름 | 열림과 닫힘 애니메이션, 화살표 회전 애니메이션, 커서 hover, 포커스 링, 시안 없음, 지시 기준 적용 |
| 키보드 | Chromium 112와 WebKit 16.4 모두 키보드 표 전체 행 통과, 열 때 커서는 선택 항목, 키보드로 열린 상태의 커서 항목 배경 gray 10, ArrowDown과 ArrowUp 끝에서 멈춤, Escape 선택 변경 없음, Tab 선택 후 다음 요소로 포커스 이동, 글자 입력 시 같은 글자로 시작하는 다음 항목 |
| 마우스 | 트리거 클릭 시 열기와 닫기, 항목 클릭 시 선택 후 닫기와 트리거 포커스 유지, 바깥 글자와 버튼 pointerdown 시 선택 변경 없이 닫기, 터치 탭 열기와 선택 정상 |
| 커서 표시 | Chromium 112와 WebKit 16.4 모두 마우스로 열면 커서 배경 없음과 aria-activedescendant 선택 항목, 마우스로 연 뒤 ArrowUp 시 커서 항목만 배경 gray 10, 닫은 뒤 마우스로 다시 열면 배경 없음 |
| 바깥 클릭 후 포커스 | Chromium 112는 클릭한 버튼 또는 body, WebKit 16.4는 버튼 클릭 시 포커스를 주지 않는 브라우저 동작으로 body |
| WebKit 16.4 트리거 클릭 포커스 | 버튼 클릭 시 포커스를 주지 않는 브라우저 동작 대응으로 트리거 클릭으로 열 때와 닫을 때 항목 클릭 후와 같은 triggerRef focus() 지정, 트리거 안 글자 span .label과 화살표 .arrow pointer-events none으로 클릭 대상은 트리거 button, Chromium 112와 WebKit 16.4 모두 Select 단독과 PageTitle 안 트리거 글자, 화살표, 위쪽 여백 클릭 지점의 elementFromPoint 결과 button, 각 지점 클릭으로 열고 닫기 2회 반복 시 포커스 트리거, :focus-visible 없음, 포커스 링 없음, Tab 포커스, Enter 열기, Escape 닫기는 포커스 트리거와 포커스 링 2px solid 표시 |
| 포커스 | 열림 중 트리거 포커스 유지, 목록 항목 포커스 없음, 포커스 링 2px solid blue 70, outline-offset 2px |
| 스토리 Controls | 기본 예시에서 1km 선택 시 Controls value 3에서 1로 연동, 트리거 aria-label "반경 1km, 반경 변경", Chromium 112 |
| 접근성 속성 | 트리거 type="button", role="combobox", aria-haspopup="listbox", aria-expanded, aria-controls, 열림 중 aria-activedescendant, aria-label "반경 3km, 반경 변경", 목록 role="listbox", aria-label 반경, 항목 role="option", aria-selected, 중복 id 없음 |
| 스타일 값 | Chromium 112와 WebKit 16.4 모두 래퍼 div, 트리거 간격 2, 최소 높이 44, 높이 44, 여백 7 0, 바깥 여백 0, 줄 높이 30, blue 70, 테두리 0, 배경 없음, text-decoration 없음, 글자 span ::after 두께 3, 글자 기준선 아래 7, 너비 글자 span 너비, 화살표 밑 밑줄 화소 없음, hover와 active 변화 없음, 목록 left 0, 트리거 아래 -2.67, 너비 108, 높이 150, z-index 2000, 테두리 2 blue 70, 모서리 16, 배경 white, 항목 48, 49, 49와 구분선 제외 높이 48, 여백 13 14, 22 700 22, 두 번째 항목부터 구분선, 선택 항목 blue 70과 체크 22, 커서와 hover 배경 gray 10 |
| 동작 줄이기 | no-preference는 clip-path와 visibility 0.2s, 화살표 transform 0.2s, 열림 시 matrix(-1, 0, 0, -1, 0, 0), reduce는 애니메이션 없이 표시와 숨김, Chromium 112와 WebKit 16.4 같음 |
| 콘솔 오류 | 0건 |
| WebKit 16.4 | Next 임시 페이지에서 키보드, 마우스, 스타일, 동작 줄이기 확인, 임시 페이지는 확인 후 삭제 |
| 기존 컴포넌트 | 기존 컴포넌트 파일 변경 없음, SvgIcon 변경 없이 사용, 전체 스토리 addon-a11y 위반 0건 |

사용자 확인 항목
| 항목 | 기기 |
| Select 터치 열기, 선택, 바깥 탭 닫기 | iOS Safari |
| Select 화면 낭독기 읽기 | iOS VoiceOver |
