탭 컴포넌트를 만들고, 필요한 공통 훅을 추가해 줘.

[0. 지시문 저장]
- 이 지시문 전체를 docs/instructions/components/tab.md로 저장, 문구 그대로
- 작업 완료 후 같은 파일 맨 아래에 [결과] 항목으로 보고 내용 추가
- 이후 변경은 기존 항목을 직접 수정, 덧붙이는 항목 작성 금지

[기준]
- 공통 기준: .claude/rules/component.md
- 시안: V2GasBrand의 찾을 곳 탭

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
- 변수: --tab-*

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
- tab.md [결과]: 시안 값과 적용 값 표, CSS 변수 목록, 명도 대비 표, 추가, 수정 파일 목록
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
