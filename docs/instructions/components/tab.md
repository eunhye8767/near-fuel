탭 컴포넌트를 만들고, 필요한 공통 훅을 추가해 줘.

[0. 지시문 저장]
- 이 지시문 전체를 docs/instructions/components/tab.md로 저장, 문구 그대로
- 작업 완료 후 같은 파일 맨 아래에 [결과] 항목으로 보고 내용 추가
- 이후 변경은 기존 항목을 직접 수정, 덧붙이는 항목 작성 금지

[기준]
- 시안: docs/design/near-fuel-design.zip, V2GasBrand의 찾을 곳 탭
- 규칙: .claude/rules/, README "11. 코딩 컨벤션", button.md [공통 기준], [변수 이름]
- 기본 상태는 시안 값 그대로, 아래에 따로 적은 값은 이 문서 기준 적용
- README에 소스가 실린 파일을 수정하면 README 소스도 같은 내용으로 변경

[1. 공통 훅]
| 훅 | 위치 | 역할 |
| useDirection | src/hooks/useDirection.ts | 숫자 값의 이전 값과 비교해 이동 방향 반환, 'left', 'right', 첫 렌더링은 null, 같은 값으로 다시 렌더링되면 마지막 방향 유지 |
- 탭 외 다른 컴포넌트에서도 쓰는 범용 훅으로 작성
- README 훅 항목에 용도, 사용법, 소스 추가

[2. Tab 컴포넌트]
- 위치: src/components/tab/Tab.tsx, Tab.module.scss, Tab.stories.tsx
- 구조: 래퍼 > 탭 목록 role="tablist" > 탭 button role="tab" + 선택 표시 캡슐 1개, 래퍼 > 패널 role="tabpanel" 1개
- props: items 배열 value와 label, value, onChange, aria-label, children
- 패널: 선택한 탭의 내용만 children으로 전달, display: none으로 숨기는 방식 금지
- 비활성 탭, 뱃지: 없음
- layer: @layer ui
- 변수: --tab-*, 버튼과 같은 map 구조

[3. 스타일]
| 항목 | 값 |
| 탭 목록 | 배경 gray 10, 여백 4, 모서리 full |
| 탭 | 높이 40, 글자 16, 같은 너비 |
| 선택한 탭 | 글자 blue 70 bold 700, hover와 active 변화 없음, 커서 default |
| 선택 안 된 탭 | 글자 gray 70 medium 500 |
| 선택 안 된 탭 hover | 배경 fn.dim(50, white), 글자 gray 80, mx.hover-only |
| 선택 안 된 탭 active | 글자 gray 90 |
| 캡슐 | 배경 white, 모서리 full, 너비 탭 목록 안쪽 너비의 1/탭 개수 |
| 포커스 | mx.focus-ring |
- 터치 동작: button 태그는 global.scss button 규칙의 user-select, touch-action 적용, 추가 선언 금지
- 그림자: 효과용 box-shadow 금지

[4. 캡슐 이동]
- 위치: 선택한 탭 인덱스 기준, 탭 개수가 바뀌어도 같은 방식으로 계산
- 이동: 가는 쪽 끝이 먼저 0.3초 동안 늘어나고 반대쪽 끝이 0.1초 늦게 따라옴, 방향은 useDirection
- 곡선: 미정, 적용한 값을 [결과]에 기록
- 동작 줄이기: prefers-reduced-motion: reduce이면 이동 애니메이션 없이 위치만 변경

[5. 동작과 접근성]
- aria: 탭 aria-selected, aria-controls는 패널 id, 패널 aria-labelledby는 선택한 탭 id
- 키보드: 왼쪽, 오른쪽 방향키와 Home, End로 이동하면서 즉시 선택, 끝에서 반대쪽 끝으로 이동
- Tab 키: 선택한 탭만 진입, 나머지 탭은 tabindex="-1"
- 이벤트 해제는 useEffect 정리 함수로 처리

[6. 스토리]
- title "Components/Tab", layout centered
- 예시: 탭 2개 주유소, 전기 / 탭 3개
- 패널에는 선택한 탭 이름 표시
- 스토리 전용 클래스로 너비 360
- 임시 스토리의 Tab 항목 삭제

[7. 문서]
- tab.md [결과]: 시안 값과 적용 값 표, CSS 변수 목록, 명도 대비 표, 최소 지원 브라우저 대조 표, 추가, 수정 파일 목록
- 최소 지원 브라우저 대조: 새로 쓰거나 바꾼 CSS 속성, HTML 속성, JS API 전체를 package.json browserslist 기준으로 대조, 근거는 MDN 호환성 표 또는 caniuse 링크
- README: 폴더 구조에 src/components/tab/, useDirection 반영
- README 11.3 layer 표: ui에 Tab 추가

[중단 조건]
- 시안 값이 위 기준과 다르면 해당 부분은 작성하지 말고 보고
- 위 기준대로 구현되지 않는 부분은 작성하지 말고 보고

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 탭 목록 | 배경 #EDEEF3, 여백 4, 모서리 24 | color.$gray '10', fn.rem(4), v.$radius 'full' |
| 탭 | 높이 40, 글자 16px, flex 1 | fn.rem(40), typo.$body 'm', flex 1 1 0으로 같은 너비 |
| 선택한 탭 | 배경 #FFFFFF, 모서리 20, 글자 #1A73E8 700, 커서 pointer | 캡슐 color.$surface 'white', v.$radius 'full', 글자 color.$blue '70', typo.$font-weight 'bold', 커서 default |
| 선택 안 된 탭 | 배경 없음, 글자 #5A6B87 500 | color.$gray '70', typo.$font-weight 'medium' |
| 선택 안 된 탭 hover | 없음 | 배경 fn.dim(50, color.$surface 'white'), 글자 color.$gray '80', mx.hover-only |
| 선택 안 된 탭 active | 없음 | 글자 color.$gray '90' |
| 포커스 | 없음 | mx.focus-ring |
| 상태 트랜지션 | 없음 | color, background-color 0.2s |
| 캡슐 이동 | 없음 | 가는 쪽 끝 0.3s, 반대쪽 끝 0.1s 지연 후 0.3s, 곡선 cubic-bezier(0.4, 0, 0.2, 1), 동작 줄이기 설정 시 transition 없음 |

CSS 변수 목록
| 구분 | 변수 |
| 크기와 배치 | --tab-padding, --tab-height, --tab-radius, --tab-font-size |
| 색 | --tab-bg-color, --tab-text-color, --tab-selected-text-color, --tab-selected-bg-color |
| 상태 색 | --tab-hover-bg-color, --tab-hover-text-color, --tab-active-text-color |
| 캡슐 이동 | --tab-duration, --tab-delay, --tab-easing |
| 캡슐 위치 | --tab-count, --tab-index, 최상위 인라인 style로 전달 |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 선택한 탭 글자 blue 70, 캡슐 white | 4.51 | 4.5 | 통과 |
| 선택 안 된 탭 글자 gray 70, 배경 gray 10 | 4.66 | 4.5 | 통과 |
| hover 글자 gray 80, 배경 gray 10 위 fn.dim(50, white) | 7.24 | 4.5 | 통과 |
| active 글자 gray 90, 배경 gray 10과 hover 배경 | 13.65, 14.67 | 4.5 | 통과 |
| 포커스 링 blue 70, 배경 gray 10 | 3.89 | 3 | 통과 |
| 캡슐 white, 탭 목록 gray 10 | 1.16 | 3 | WCAG 1.4.11 대상 아님, 글자 색과 굵기로 식별 |

최소 지원 브라우저
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| CSS 변수 선언 | Chrome 49, Edge 15, Firefox 31, Safari 9.1, iOS Safari 9.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| display: flex | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-flow | Chrome 29, Edge 12, Firefox 28, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| align-items | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| justify-content | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| flex | Chrome 29, Edge 12, Firefox 22, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex |
| position: relative | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position |
| position: absolute | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position |
| top | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top |
| right | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/right |
| left | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left |
| width | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width |
| height | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| min-width | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width |
| padding | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding |
| background | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background |
| background-color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| border-radius | Chrome 4, Edge 12, Firefox 4, Safari 5, iOS Safari 4.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color |
| font-family | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family |
| font-size | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size |
| font-weight | Chrome 2, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight |
| line-height | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height |
| letter-spacing | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing |
| outline | Chrome 94, Edge 94, Firefox 88, Safari 16.4, iOS Safari 16.4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline |
| outline-offset | Chrome 1, Edge 15, Firefox 1.5, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset |
| cursor | Chrome 1, Edge 12, Firefox 1, Safari 1.2, iOS Safari 13.4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor |
| transition | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition |
| transition-property | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property |
| transition-duration | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-duration |
| transition-timing-function | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function |
| transition-delay 여러 값 | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-delay |
| :hover | Chrome 1, Edge 12, Firefox 1, Safari 2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover |
| :active | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active |
| :focus-visible | Chrome 86, Edge 86, Firefox 85, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible |
| :not() | Chrome 1, Edge 12, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not |
| :disabled | Chrome 1, Edge 12, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:disabled |
| @layer | Chrome 99, Edge 99, Firefox 97, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 18.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| @media | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media |
| prefers-reduced-motion | Chrome 74, Edge 79, Firefox 63, Safari 10.1, iOS Safari 10.3, 삼성 인터넷 11.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| any-hover | Chrome 41, Edge 16, Firefox 64, Safari 9, iOS Safari 9, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover |
| any-pointer | Chrome 41, Edge 12, Firefox 64, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer |
| calc() | Chrome 26, Edge 12, Firefox 16, Safari 7, iOS Safari 7, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| calc() 중첩 | Chrome 51, Edge 16, Firefox 48, Safari 11, iOS Safari 11, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| var() | Chrome 49, Edge 15, Firefox 31, Safari 9.1, iOS Safari 9.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rem | Chrome 4, Edge 12, Firefox 3.6, Safari 5, iOS Safari 4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| #rrggbbaa 색 | Chrome 62, Edge 79, Firefox 49, Safari 10, iOS Safari 9.3, 삼성 인터넷 8.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/hex-color |
| cubic-bezier() | Chrome 16, Edge 12, Firefox 4, Safari 6, iOS Safari 6, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier |
| tabindex | Chrome 1, Edge 12, Firefox 1.5, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/tabindex |
| id | Chrome 1, Edge 12, Firefox 32, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/id |
| class | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| style | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/style |
| role, aria-label, aria-selected, aria-controls, aria-labelledby | Chrome 4, Edge 12, Firefox 2, Safari 4, iOS Safari 3.2, 삼성 인터넷 4 | caniuse 기준 대상 버전 모두 부분 지원 | https://caniuse.com/wai-aria |
| button type | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button |
| click 이벤트 | Chrome 1, Edge 12, Firefox 6, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/click_event |
| keydown 이벤트 | Chrome 1, Edge 12, Firefox 6, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keydown_event |
| KeyboardEvent.key | Chrome 51, Edge 12, Firefox 23, Safari 10.1, iOS Safari 10.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/key |
| Event.preventDefault() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/preventDefault |
| HTMLElement.focus() | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| style.setProperty() | Chrome 1, Edge 12, Firefox 1, Safari 6, iOS Safari 6, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/CSSStyleDeclaration/setProperty |
| Array.prototype.findIndex() | Chrome 45, Edge 12, Firefox 25, Safari 8, iOS Safari 8, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex |
| Array.prototype.find() | Chrome 45, Edge 12, Firefox 25, Safari 8, iOS Safari 8, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/find |
| Array.prototype.map() | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map |
| Array.prototype.filter() | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter |
| Math.max() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/max |
| 템플릿 리터럴 | Chrome 41, Edge 12, Firefox 34, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals |

추가한 파일
| 파일 | 내용 |
| tab.md | 지시문, 결과 |
| useDirection.ts | 이전 값 대비 이동 방향 훅 |
| Tab.tsx, Tab.module.scss | 탭 컴포넌트, 스타일 |
| Tab.stories.tsx, Tab.stories.module.scss | 탭 2개, 탭 3개 예시, 스토리 전용 너비 360 |

수정한 파일
| 파일 | 내용 |
| components.ts | 임시 스토리의 Tab 항목 삭제 |
| 임시 스토리 Tab.stories.tsx | 삭제 |
| README.md | 폴더 구조에 tab/, useDirection.ts 추가, 8.14 훅에 useDirection 용도와 사용법과 소스 추가, 11.3 layer 표 ui에 Tab 추가 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Chrome 159 headless |
| pnpm build, pnpm lint, pnpm lint:css, tsc | 통과 |
| W3C CSS 검사 | 로컬 css-validator, Storybook 빌드와 Next 빌드 CSS 14개 파일, Tab CSS는 CSS Level 3 + SVG와 CSS Level 3 프로필 모두 오류 0건, 그 외 파일은 기본 프로필 CSS Level 3 + SVG 오류 0건, CSS Level 3 프로필은 기존 Alert CSS pointer-events 1건 |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 70개 위반 0건, Tab Default와 ThreeItems 너비 360, 600, 1000, 1280 모두 0건 |
| 시안 값 | 탭 목록 360x48, 여백 4, 배경 gray 10, 모서리 full, 탭 높이 40, 글자 16, 너비 176으로 같음, 선택한 탭 blue 70 700, 선택 안 된 탭 gray 70 500, 캡슐 white, 모서리 full, 포커스 링 2px solid blue 70, 간격 2px |
| 키보드 | 방향키, Home, End로 포커스, 선택, 패널 내용이 함께 변경, 탭 3에서 ArrowRight는 탭 1, 탭 1에서 ArrowLeft는 탭 3으로 이동 |
| Tab 키 | 선택한 탭만 진입, 나머지 탭 tabindex="-1", 다음 Tab 키로 탭 목록 이탈, Shift+Tab으로 선택한 탭 복귀 |
| 캡슐 방향 | 오른쪽 이동은 right 지연 0ms, left 지연 100ms, 왼쪽 이동은 반대, 시간 300ms, 시작 후 50~67ms에 가는 쪽 끝만 이동하고 반대쪽 끝은 위치 유지 |
| 캡슐 위치 | 탭 2개, 3개의 모든 선택 위치에서 캡슐과 선택한 탭의 좌우 위치, 너비 일치, 차이 0.01px 이하 |
| 건너뛰는 이동 | 탭 1과 탭 3 사이 클릭, Home, End, 끝에서 반대쪽 끝 이동 모두 인덱스 증가는 오른쪽, 감소는 왼쪽 방향, 종료 위치 일치 |
| 동작 줄이기 | transition 0개, 클릭 직후 캡슐이 선택한 탭 위치 |
| 상태 | 선택 안 된 탭 hover 글자 gray 80, 배경 rgba(255, 255, 255, 0.5), active 글자 gray 90, 선택한 탭은 hover와 active에서 글자 blue 70, 배경 투명 유지, 커서 default |
| 패널 | 패널 1개, 선택한 탭 이름만 출력, aria-labelledby와 선택한 탭 id 일치, 모든 탭의 aria-controls와 패널 id 일치 |
| 기존 컴포넌트 | 버튼 4종 [결과] 값과 상태 색, Alert 애니메이션, 닫힘, 포커스, 스크롤, 닫힘 중 클릭 차단, 스토리 배치 결과가 이전 확인과 같음 |

사용자 확인 항목
| 항목 | 기기 |
| 탭 누름 상태 표시 | iOS Safari |
| 캡슐 이동 | iOS Safari |
