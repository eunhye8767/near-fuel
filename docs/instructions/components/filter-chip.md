필터 칩 컴포넌트를 만들고, 필요한 공통 훅, 토큰, 로고와 아이콘 파일을 추가해 줘.

[0. 지시문 저장]
- 이 지시문 전체를 docs/instructions/components/filter-chip.md로 저장, 문구 그대로, 단 [3. 로고 파일]과 [4. 아이콘 파일]의 SVG 코드는 파일 이름만 남기고 코드는 생략
- 작업 완료 후 같은 파일 맨 아래에 [결과] 항목으로 보고 내용 추가
- 이후 변경은 기존 항목을 직접 수정, 덧붙이는 항목 작성 금지

[기준]
- 시안: docs/design/near-fuel-design.zip, V2GasBrand의 브랜드 필터, V2EvSelect의 충전기 타입
- 규칙: .claude/rules/, README "11. 코딩 컨벤션", button.md [공통 기준], [변수 이름]
- 기본 상태는 시안 값 그대로, 아래에 따로 적은 값은 이 문서 기준 적용
- README에 소스가 실린 파일을 수정하면 README 소스도 같은 내용으로 변경

[1. 토큰]
- src/styles/abstracts/_variables.scss에 같은 역할의 토큰이 없으면 추가
| 토큰 | 값 |
| 브레이크포인트 | 모바일 ~767, 태블릿 768~1023, PC 1024~ |
| 화면 좌우 여백 | 모바일 16, 태블릿 24, PC 32 |
- 미디어 쿼리는 기존 mx.mq 사용

[2. 공통 훅]
| 훅 | 위치 | 역할 |
| useDragScroll | src/hooks/useDragScroll.ts | 가로 스크롤 영역을 마우스로 끌어 스크롤, 5px 넘게 움직이면 손을 뗀 뒤 클릭 1회 무시 |
- 마우스 입력만 처리, 터치는 브라우저 기본 스크롤 사용, 드래그 중 글자 선택 없음
- 클릭 1회 무시 해제 시점: 드래그 후 click, 다음 pointerdown, 다음 keydown
- 다른 가로 스크롤 영역에서도 쓰는 범용 훅으로 작성
- 이벤트 해제는 useEffect 정리 함수로 처리
- README 훅 항목에 용도, 사용법, 소스 추가

[3. 로고 파일]
- 아래 코드로 src/assets/images/logo/에 생성, 문구 그대로, 생성 후 파일 수정 금지
- svgr 설정: logo 폴더 규칙 추가, 너비와 높이 제거, svg 태그의 class와 style 제거, viewBox 유지, id 유지, 색 변환 없음
- svgr 설정 위치: next.config.ts와 .storybook/main.ts 두 곳에 같은 값
- SvgIcon: logo 폴더 로드 추가, 사용 방식은 기존 motion 옵션과 같은 형태
- README 8.13.2 svg 파일 위치 표에 logo 폴더 행 추가, 8.13.5 SvgIcon props 표 갱신
- S-OIL 로고 버전: 미정, 시안과 같은 초록 원 버전으로 생성, 확정 시 파일 교체

gs-caltex.svg

hyundai-oilbank.svg

s-oil.svg

altteul.svg

[4. 아이콘 파일]
- 아래 코드로 src/assets/images/icon/에 생성, 문구 그대로

gas-station-line.svg

ev-dc-combo-line.svg

ev-nacs-line.svg

ev-ac-line.svg

ev-chademo-line.svg

[5. FilterChip, FilterChipGroup 컴포넌트]
- 위치: src/components/filter-chip/FilterChip.tsx, FilterChipGroup.tsx, 각 .module.scss, FilterChip.stories.tsx, FilterChipGroup.stories.tsx
- FilterChip: button type="button", aria-pressed로 선택 상태 표시
- FilterChip props: label, selected, icon은 icon 폴더 SvgIcon 이름, logo는 logo 폴더 SvgIcon 이름, onClick
- FilterChipGroup: role="group"과 aria-label, 여러 개 선택
- FilterChipGroup props: aria-label, items 배열 value, label, icon 또는 logo, value 배열, onChange
- layer: FilterChip은 @layer ui, FilterChipGroup은 @layer components
- 변수: FilterChip은 --filterchip-*, FilterChipGroup은 --filterchipgroup-*, 버튼과 같은 map 구조
- 아이콘: SvgIcon 20, aria-hidden, 색은 칩 글자색
- 로고: SvgIcon 20, aria-hidden, 로고 원래 색 유지
| 상표 | 표시 |
| SK에너지 | gas-station-line 아이콘 |
| GS칼텍스 | gs-caltex 로고 |
| S-OIL | s-oil 로고 |
| 현대오일뱅크 | hyundai-oilbank 로고 |
| 알뜰 | altteul 로고 |
| 자가상표 | gas-station-line 아이콘 |
| 충전 타입 | 표시 |
| DC콤보 | ev-dc-combo-line 아이콘 |
| NACS(테슬라) | ev-nacs-line 아이콘 |
| AC완속 | ev-ac-line 아이콘 |
| 차데모 | ev-chademo-line 아이콘 |

[6. 스타일]
| 항목 | 값 |
| 칩 | 높이 40, 좌우 여백 왼쪽 8 오른쪽 14, 모서리 full, 글자 16 medium 500, 아이콘과 글자 간격 8 |
| 칩 사이 간격 | 6 |
| 선택 안 됨 기본 | 테두리 1px gray 30, 배경 white, 글자 gray 80 |
| 선택 안 됨 hover | 테두리 1px blue 70 + box-shadow inset 0 0 0 1px blue 70, 배경 white, 글자 gray 80, mx.hover-only |
| 선택 안 됨 active | hover와 같은 테두리, 배경 gray 10 |
| 선택됨 | 테두리 1px blue 70 + box-shadow inset 0 0 0 1px blue 70, 배경 blue 10, 글자 gray 90, hover와 active 변화 없음 |
| 포커스 | 링 잘림 없음, 칩과 그룹의 크기, 여백, 간격 변화 없음, 칩 안쪽에 mx.focus-ring($offset: -5px), 선택된 칩 테두리 2px 안쪽에 간격 1px, 그 안쪽에 링 2px, 색과 굵기는 mx.focus-ring 기본값 |
- 선택 전환 시 크기 변화 없음, 테두리 색과 inset 테두리는 같은 시간으로 전환
- 동작 줄이기: 칩 스타일은 동작 줄이기와 관계없이 같음, 칩 선택 시 애니메이션 없이 이동만 유지
- 터치 동작: button 태그는 global.scss button 규칙의 user-select, touch-action 적용, 추가 선언 금지
- 그림자: 효과용 box-shadow 금지, 테두리 대체용 inset만 허용

[7. 스크롤]
- 그룹 가로 스크롤, 스크롤바 숨김은 mx.scrollbar-hidden, 스크롤 스냅 없음
- 끝 튕김: overscroll-behavior-x: none
- 처음과 끝 여백: 화면 좌우 여백 토큰, 모바일 16, 태블릿 24, PC 32, scroll-padding-inline 같은 값
- 화면 끝까지 넓히는 바깥 여백 처리는 화면 작업 때 사용하는 곳에서 지정
- 칩 선택 시: 그룹의 보이는 영역 밖으로 잘린 칩만 잘린 쪽 칩 끝이 scroll-padding 안쪽 경계에 닿는 위치로 가로 이동, 보이는 영역 판정에 scroll-padding 영역 미포함, 판정 오차 1px 이하 허용, 이동 거리 올림 없음, 가운데 정렬 아님, 세로 스크롤 위치 변화 없음, 동작 줄이기 설정 시 애니메이션 없이 이동
- 처음 표시 시: 선택한 첫 칩에 칩 선택 시와 같은 판정과 이동 적용, 애니메이션 없이 이동
- 키보드 포커스 시: 브라우저 기본 포커스 스크롤 적용 후, 포커스한 칩이 :focus-visible이고 보이는 영역 밖으로 1px 넘게 잘린 경우만 칩 선택 시와 같은 이동 적용, 마우스와 터치 포커스는 이동 없음
- 드래그: useDragScroll로 마우스 드래그, 터치는 브라우저 기본 스크롤

[8. 스토리]
- FilterChip: title "Components/FilterChip", layout centered, 선택 안 됨, 선택됨, 아이콘, 로고 예시
- icon, logo Controls는 폴더 파일 이름 select
- FilterChipGroup: title "Components/FilterChipGroup", layout centered, 스토리 전용 클래스로 너비 360
- 브랜드 예시: SK에너지, GS칼텍스, S-OIL, 현대오일뱅크, 알뜰, 자가상표 순서, 기본 선택 S-OIL
- 충전 타입 예시: DC콤보, NACS(테슬라), AC완속, 차데모 순서, 기본 선택 DC콤보
- 임시 스토리의 FilterChip 항목 삭제

[9. 문서]
- filter-chip.md [결과]: 시안 값과 적용 값 표, CSS 변수 목록, 명도 대비 표, 최소 지원 브라우저 대조 표, 추가, 수정 파일 목록
- 최소 지원 브라우저 대조: 새로 쓰거나 바꾼 CSS 속성, HTML 속성, JS API 전체를 package.json browserslist 기준으로 대조, 근거는 MDN 호환성 표 또는 caniuse 링크
- README: 폴더 구조에 src/components/filter-chip/, src/assets/images/logo/, useDragScroll 반영
- README 11.1 변수 표에 FilterChipGroup filterchipgroup 추가
- README 11.3 layer 표: ui에 FilterChip, components에 FilterChipGroup 추가
- button.md [공통 기준] 그림자 항목에 "테두리 대체용 inset 허용" 추가, README에 같은 규칙이 있으면 같은 문구 반영

[10. README 오피넷 상표 코드]
- "6. 외부 API" > "6.1. 오피넷 요청, 응답" 아래에 "6.1.1. 상표 코드" 항목 추가, 6.1의 "작성 예정"은 유지, 목차 변경 없음
- 출처: 오피넷 주유소 상세정보(ID) 오픈 API 반환값 POLL_DIV_CD, https://www.opinet.co.kr/user/custapi/openApiInfoDtl.do?apiId=1
- 아래 표를 문구 그대로 추가

| 오피넷 코드 | 상표 | 시안 칩 | 로고 필요 |
|---|---|---|---|
| SKE | SK에너지 | SK에너지 | 필요 |
| GSC | GS칼텍스 | GS칼텍스 | 필요 |
| HDO | 현대오일뱅크 | 현대오일뱅크 | 필요 |
| SOL | S-OIL | S-OIL | 필요 |
| RTE | 자영알뜰 | 알뜰 | 필요, 알뜰 로고 하나 |
| RTX | 고속도로알뜰 | 알뜰 | 위와 같음 |
| NHO | 농협알뜰 | 알뜰 | 위와 같음 |
| ETC | 자가상표 | 자가상표 | 없음, 주유소 아이콘 |
| E1G | E1 | 없음 | 미정 |
| SKG | SK가스 | 없음 | 미정 |

[중단 조건]
- 시안 값이 위 기준과 다르면 해당 부분은 작성하지 말고 보고
- 위 기준대로 구현되지 않는 부분은 작성하지 말고 보고

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 칩 | 높이 40, 여백 0 14 0 8, 모서리 20, 글자 16px 500, 간격 6, 아이콘 24, flex none | fn.rem(40), fn.rem(14), fn.rem(8), v.$radius 'full', typo.$body 'm', typo.$font-weight 'medium', fn.rem(8), 아이콘과 로고 fn.rem(20), flex none |
| 칩 사이 간격 | 6 | fn.rem(6) |
| 선택 안 됨 | 테두리 1px #CED3DE, 배경 #FFFFFF, 글자 #455368 | 테두리 1px color.$gray '30', color.$surface 'white', color.$gray '80' |
| 선택 안 됨 hover | 없음 | 테두리 1px color.$blue '70', box-shadow inset 0 0 0 1px color.$blue '70', 배경 color.$surface 'white', 글자 color.$gray '80', mx.hover-only |
| 선택 안 됨 active | 없음 | hover와 같은 테두리 1px color.$blue '70', box-shadow inset 0 0 0 1px color.$blue '70', 배경 color.$gray '10', button.pressed |
| 선택됨 | 테두리 2px #1A73E8, 배경 #E8F0FE, 글자 #1D232B | 테두리 1px color.$blue '70', box-shadow inset 0 0 0 1px color.$blue '70', 배경 color.$blue '10', 글자 color.$gray '90' |
| 포커스 | 없음 | mx.focus-ring($offset: -5px), 칩 안쪽 표시, 선택된 칩 테두리 2px 안쪽에 간격 1px, 링 2px |
| 상태 트랜지션 | 없음 | color, background-color, border-color, box-shadow 0.2s |
| 동작 줄이기 | 없음 | 칩 선택 시 애니메이션 없이 이동 |
| 상표 칩 표시 | SK에너지 sk-mark.png, GS칼텍스와 자가상표 점선 원 | SK에너지와 자가상표 gas-station-line 아이콘, GS칼텍스, S-OIL, 현대오일뱅크, 알뜰 로고 |
| 그룹 | 간격 6, 여백 0 20px, 바깥 여백 0 -20px, overflow-x auto | fn.rem(6), v.$screen-padding-x 모바일 16, 태블릿 24, PC 32, scroll-padding-inline 같은 값, 바깥 여백 미적용, mx.scrollbar-hidden, overscroll-behavior-x none |
| 칩 선택 시 이동 | 잘린 칩을 여백 20 안쪽까지 이동, 동작 줄이기 설정 시 애니메이션 없음 | 그룹의 보이는 영역 밖으로 1px 넘게 잘린 칩만 이동, scroll-padding 영역은 판정 미포함, 잘린 쪽 칩 끝을 scroll-padding 안쪽 경계에 맞춤, 선택과 해제 모두 적용 |
| 처음 표시 시 이동 | requestAnimationFrame, document.fonts.ready, window load 후 선택한 칩 이동 | 마운트 직후, document.fonts.ready 후 선택한 첫 칩에 칩 선택 시와 같은 판정과 이동 적용 |
| 키보드 포커스 시 이동 | 없음 | 그룹 onFocus 후 requestAnimationFrame으로 브라우저 기본 포커스 스크롤 이후 판정, 포커스한 칩이 :focus-visible이고 보이는 영역 밖으로 1px 넘게 잘린 경우만 칩 선택 시와 같은 이동, 마우스와 터치 포커스는 이동 없음 |

CSS 변수 목록
| 구분 | 변수 |
| FilterChip 크기와 배치 | --filterchip-height, --filterchip-padding-left, --filterchip-padding-right, --filterchip-gap, --filterchip-radius, --filterchip-font-size, --filterchip-icon-size |
| FilterChip 색 | --filterchip-text-color, --filterchip-border-color, --filterchip-bg-color |
| FilterChip 상태 색 | --filterchip-hover-border-color, --filterchip-active-bg-color, --filterchip-selected-text-color, --filterchip-selected-border-color, --filterchip-selected-bg-color |
| FilterChipGroup | --filterchipgroup-gap, --filterchipgroup-padding-x, 태블릿과 PC에서 --filterchipgroup-padding-x 값 변경 |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 선택 안 됨 글자 gray 80, 배경 white | 7.81 | 4.5 | 통과 |
| active 글자 gray 80, 배경 gray 10 | 6.74 | 4.5 | 통과 |
| 선택됨 글자 gray 90, 배경 blue 10 | 13.8 | 4.5 | 통과 |
| 아이콘 gray 80, 배경 white와 gray 10 | 7.81, 6.74 | 3 | 통과 |
| 선택됨 아이콘 gray 90, 배경 blue 10 | 13.8 | 3 | 통과 |
| 선택됨 테두리 blue 70, 배경 white | 4.51 | 3 | 통과 |
| 포커스 링 blue 70, 배경 white | 4.51 | 3 | 통과 |
| 포커스 링 blue 70, 배경 gray 10 | 3.89 | 3 | 통과 |
| 포커스 링 blue 70, 배경 blue 10 | 3.93 | 3 | 통과 |
| 선택 안 됨 테두리 gray 30, 배경 white | 1.5 | 3 | WCAG 1.4.11 대상 아님, 칩 글자로 식별 |
| hover 테두리 blue 70, 배경 white | 4.51 | 3 | 통과 |

최소 지원 브라우저
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| CSS 변수 선언 | Chrome 49, Edge 15, Firefox 31, Safari 9.1, iOS Safari 9.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| display: flex | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-flow | Chrome 29, Edge 12, Firefox 28, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| align-items | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| justify-content | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| flex: none | Chrome 29, Edge 12, Firefox 22, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex |
| gap, flex 레이아웃 | Chrome 84, Edge 84, Firefox 63, Safari 14.1, iOS Safari 14.5, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap |
| height | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| padding | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding |
| background-color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| border | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border |
| border-radius | Chrome 4, Edge 12, Firefox 4, Safari 5, iOS Safari 4.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| box-shadow inset | Chrome 1, Edge 12, Firefox 3.5, Safari 5, iOS Safari 4.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow |
| color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color |
| font-family | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family |
| font-size | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size |
| font-weight | Chrome 2, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight |
| line-height | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height |
| letter-spacing | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing |
| overflow-x: auto | Chrome 1, Edge 12, Firefox 3.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-x |
| overscroll-behavior-x | Chrome 63, Edge 18, Firefox 59, Safari 16, iOS Safari 16, 삼성 인터넷 8.0 | 부분 지원, 스크롤할 내용이 없는 영역에서 효과 없음, 그룹은 칩이 넘칠 때만 스크롤 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x |
| scroll-padding-inline | Chrome 69, Edge 79, Firefox 68, Safari 15, iOS Safari 15, 삼성 인터넷 10.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline |
| outline | Chrome 94, Edge 94, Firefox 88, Safari 16.4, iOS Safari 16.4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline |
| outline-offset | Chrome 1, Edge 15, Firefox 1.5, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset |
| outline-offset 음수 값 | Chrome 1, Edge 15, Firefox 1.5, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원, MDN 호환성 표에 음수 값 별도 제한 없음 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset |
| transition 여러 값 | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition |
| :hover | Chrome 1, Edge 12, Firefox 1, Safari 2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover |
| :active | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active |
| :focus-visible | Chrome 86, Edge 86, Firefox 85, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible |
| :not() | Chrome 1, Edge 12, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not |
| :disabled | Chrome 1, Edge 12, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:disabled |
| ::-webkit-scrollbar | Chrome 2, Edge 79, Safari 4, iOS Safari 3, 삼성 인터넷 1.0, Firefox 153과 154 부분 지원, 155에서 제거 | Firefox 111 미지원, Firefox는 같은 mixin의 scrollbar-width: none 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar |
| scrollbar-width | Firefox 64, Chrome 121부터, Edge 121부터, Safari 18.2부터, iOS Safari 18.2부터, 삼성 인터넷 25.0부터 | Chrome, Edge, Safari, iOS Safari, 삼성 인터넷 미지원, 같은 mixin의 ::-webkit-scrollbar 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width |
| @layer | Chrome 99, Edge 99, Firefox 97, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 18.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| @media | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media |
| min-width 미디어 쿼리 | Chrome 1, Edge 12, Firefox 2, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width |
| prefers-reduced-motion | Chrome 74, Edge 79, Firefox 63, Safari 10.1, iOS Safari 10.3, 삼성 인터넷 11.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| any-hover | Chrome 41, Edge 16, Firefox 64, Safari 9, iOS Safari 9, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover |
| any-pointer | Chrome 41, Edge 12, Firefox 64, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer |
| var() | Chrome 49, Edge 15, Firefox 31, Safari 9.1, iOS Safari 9.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rem | Chrome 4, Edge 12, Firefox 3.6, Safari 5, iOS Safari 4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| currentColor | Chrome 1, Edge 12, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value |
| button type | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button |
| class | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| role, aria-label, aria-pressed, aria-hidden | Chrome 4, Edge 12, Firefox 2, Safari 4, iOS Safari 3.2, 삼성 인터넷 4 | caniuse 기준 대상 버전 모두 부분 지원 | https://caniuse.com/wai-aria |
| SVG svg viewBox | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 3, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/svg |
| SVG defs | Chrome 1, Edge 12, Firefox 1.5, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/defs |
| SVG path | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 3, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/path |
| SVG circle | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/circle |
| SVG rect | Chrome 1, Edge 12, Firefox 1.5, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/rect |
| SVG linearGradient | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/linearGradient |
| SVG linearGradient gradientTransform | Chrome 1, Edge 79, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/gradientTransform |
| SVG linearGradient gradientUnits | Chrome 1, Edge 79, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/gradientUnits |
| SVG linearGradient href | Chrome 50, Edge 12, Firefox 51, Safari 12.1, iOS Safari 12.2, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/href |
| SVG radialGradient | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/radialGradient |
| SVG radialGradient gradientTransform | Chrome 1, Edge 79, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/gradientTransform |
| SVG radialGradient gradientUnits | Chrome 1, Edge 79, Firefox 1.5, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/gradientUnits |
| SVG radialGradient href | Chrome 50, Edge 12, Firefox 51, Safari 12.1, iOS Safari 12.2, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/href |
| SVG stop | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 3, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/stop |
| SVG stop-color | Chrome 1, Edge 15, Firefox 3, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-color |
| SVG fill | Chrome 1, Edge 15, Firefox 3, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill |
| SVG stroke | Chrome 1, Edge 15, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke |
| SVG stroke-width | Chrome 1, Edge 15, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-width |
| SVG stroke-linecap | Chrome 1, Edge 15, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap |
| SVG stroke-linejoin | Chrome 1, Edge 15, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin |
| SVG transform 속성 | Chrome 36, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 3.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/transform |
| SVG id | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/id |
| pointerdown 이벤트 | Chrome 55, Edge 12, Firefox 59, Safari 13, iOS Safari 13, 삼성 인터넷 6.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event |
| pointermove 이벤트 | Chrome 55, Edge 12, Firefox 59, Safari 13, iOS Safari 13, 삼성 인터넷 6.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointermove_event |
| pointerup 이벤트 | Chrome 55, Edge 12, Firefox 59, Safari 13, iOS Safari 13, 삼성 인터넷 6.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointerup_event |
| PointerEvent.pointerId | Chrome 55, Edge 12, Firefox 59, Safari 13, iOS Safari 13, 삼성 인터넷 6.0 | 지원 | https://developer.mozilla.org/docs/Web/API/PointerEvent/pointerId |
| PointerEvent.pointerType | Chrome 55, Edge 12, Firefox 59, Safari 13, iOS Safari 13, 삼성 인터넷 6.0 | 지원 | https://developer.mozilla.org/docs/Web/API/PointerEvent/pointerType |
| MouseEvent.button | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/MouseEvent/button |
| MouseEvent.buttons | Chrome 43, Edge 12, Firefox 15, Safari 11.1, iOS Safari 11.3, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/API/MouseEvent/buttons |
| MouseEvent.clientX | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/MouseEvent/clientX |
| Element.setPointerCapture() | Chrome 55, Edge 12, Firefox 59, Safari 13, iOS Safari 13, 삼성 인터넷 6.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture |
| selectstart 이벤트 | Chrome 1, Edge 12, Firefox 52, Safari 1.3, 삼성 인터넷 1.0, iOS Safari 미지원 | iOS Safari 미지원, 칩 글자는 global.scss button 규칙의 user-select: none 적용 | https://developer.mozilla.org/docs/Web/API/Node/selectstart_event |
| click 이벤트 | Chrome 1, Edge 12, Firefox 6, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/click_event |
| keydown 이벤트 | Chrome 1, Edge 12, Firefox 6, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keydown_event |
| focusin 이벤트, React onFocus가 사용하는 이벤트 | Chrome 1, Edge 12, Firefox 52, Safari 5, iOS Safari 4.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/focusin_event |
| requestAnimationFrame() | Chrome 24, Edge 12, Firefox 23, Safari 7, iOS Safari 7, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/requestAnimationFrame |
| cancelAnimationFrame() | Chrome 24, Edge 12, Firefox 23, Safari 7, iOS Safari 7, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/cancelAnimationFrame |
| addEventListener() capture | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener |
| removeEventListener() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener |
| Event.preventDefault() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/preventDefault |
| Event.stopPropagation() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/stopPropagation |
| Element.scrollLeft | Chrome 86, Edge 86, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/scrollLeft |
| Element.scrollTo() 옵션 | Chrome 61, Edge 79, Firefox 36, Safari 14, iOS Safari 14, 삼성 인터넷 8.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/scrollTo |
| Element.getBoundingClientRect() | Chrome 2, Edge 12, Firefox 3, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/getBoundingClientRect |
| getComputedStyle() | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/getComputedStyle |
| scroll-padding-left와 scroll-padding-right 계산값 읽기 | Chrome 69, Edge 79, Firefox 68, Safari 14.1, iOS Safari 14.5, 삼성 인터넷 10.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-left, https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right |
| Element.matches() :focus-visible | Chrome 33, Edge 15, Firefox 34, Safari 8, iOS Safari 8, 삼성 인터넷 2.0 | 지원, :focus-visible 선택자는 :focus-visible 행 기준 | https://developer.mozilla.org/docs/Web/API/Element/matches |
| Window.matchMedia() | Chrome 9, Edge 12, Firefox 6, Safari 5.1, iOS Safari 5, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/matchMedia |
| MediaQueryList.matches | Chrome 9, Edge 12, Firefox 6, Safari 5.1, iOS Safari 5, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/MediaQueryList/matches |
| Document.fonts | Chrome 35, Edge 79, Firefox 41, Safari 10, iOS Safari 10, 삼성 인터넷 3.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/fonts |
| FontFaceSet.ready | Chrome 35, Edge 79, Firefox 41, Safari 10, iOS Safari 10, 삼성 인터넷 3.0 | 지원 | https://developer.mozilla.org/docs/Web/API/FontFaceSet/ready |
| Promise.prototype.then() | Chrome 32, Edge 12, Firefox 29, Safari 8, iOS Safari 8, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise/then |
| Array.prototype.includes() | Chrome 47, Edge 14, Firefox 43, Safari 9, iOS Safari 9, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/includes |
| Array.prototype.filter() | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter |
| Array.prototype.findIndex() | Chrome 45, Edge 12, Firefox 25, Safari 8, iOS Safari 8, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex |
| Array.prototype.map() | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map |
| Array.prototype.join() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/join |
| Object.keys() | Chrome 5, Edge 12, Firefox 4, Safari 5, iOS Safari 5, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/keys |
| String.prototype.replace() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/replace |
| 배열 전개 구문 | Chrome 46, Edge 12, Firefox 16, Safari 8, iOS Safari 8, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Spread_syntax#spread_in_array_literals |
| Math.abs() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/abs |
| parseFloat() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/parseFloat |
| 템플릿 리터럴 | Chrome 41, Edge 12, Firefox 34, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals |

추가한 파일
| 파일 | 내용 |
| filter-chip.md | 지시문, 결과 |
| useDragScroll.ts | 마우스 드래그 가로 스크롤 훅 |
| FilterChip.tsx, FilterChip.module.scss | 필터 칩 컴포넌트, 스타일 |
| FilterChipGroup.tsx, FilterChipGroup.module.scss | 필터 칩 그룹 컴포넌트, 스타일 |
| FilterChip.stories.tsx | 선택 안 됨, 선택됨, 아이콘, 로고 예시 |
| FilterChipGroup.stories.tsx, FilterChipGroup.stories.module.scss | 주유소 브랜드, 충전기 타입 예시, 스토리 전용 너비 360 |
| logo/gs-caltex.svg, hyundai-oilbank.svg, s-oil.svg, altteul.svg | 상표 로고, 지시문 코드 그대로 |
| icon/gas-station-line.svg, ev-dc-combo-line.svg, ev-nacs-line.svg, ev-ac-line.svg, ev-chademo-line.svg | 아이콘, 지시문 코드 그대로 |

수정한 파일
| 파일 | 내용 |
| _variables.scss | $breakpoint 태블릿 768px, PC 1024px, $screen-padding-x 모바일 16, 태블릿 24, PC 32 추가 |
| next.config.ts | svgr 규칙을 svgrRule 함수로 통합, logo 폴더 규칙 추가, 색 변환은 icon 폴더만 적용, cleanupIds 주석을 파일 간 id 충돌 방지로 변경 |
| .storybook/main.ts | svgr 설정을 svgrPlugin 함수로 통합, logo 폴더 규칙 추가, excludeFiles에 logo 폴더 추가 |
| SvgIcon.tsx | logo 폴더 로드, logo props 추가, 없는 파일 경고에 폴더 이름 출력, icon과 logo 폴더 파일 이름 목록 ICON_NAMES, LOGO_NAMES export |
| components.ts | 임시 스토리의 FilterChip 항목 삭제 |
| Button.stories.tsx, TileButton.stories.tsx, CircleButton.stories.tsx, TextButton.stories.tsx | 아이콘 목록을 SvgIcon.tsx ICON_NAMES로 변경 |
| src/stories/iconNames.ts | 삭제, SvgIcon.tsx ICON_NAMES와 같은 목록 |
| 임시 스토리 FilterChip.stories.tsx | 삭제 |
| button.md | [공통 기준] 그림자 항목에 테두리 대체용 inset 허용 추가 |
| README.md | 폴더 구조에 filter-chip/, useDragScroll.ts, assets/images/logo/ 추가, 6.1.1 상표 코드 추가, 8.7과 8.13.3.1 next.config.ts 소스, 8.13.4.1 SvgIcon.tsx 소스, 8.15.3.1 main.ts 소스 변경, 8.13.2 표에 logo 행 추가, 8.13.5 props 표에 logo 추가, 8.14 훅에 useDragScroll 용도와 사용법과 소스 추가, 11.1 변수 표에 FilterChipGroup 추가, 11.3 layer 표 ui에 FilterChip, components에 FilterChipGroup 추가 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Playwright 1.32.3의 Chromium 112, WebKit 16.4 |
| pnpm build, pnpm lint, pnpm lint:css, tsc | 통과 |
| W3C CSS 검사 | 로컬 css-validator, Storybook 빌드와 Next 빌드 CSS 16개 파일, FilterChip과 FilterChipGroup CSS는 CSS Level 3 + SVG와 CSS Level 3 프로필 모두 오류 0건, 그 외 파일은 기본 프로필 CSS Level 3 + SVG 오류 0건, CSS Level 3 프로필은 기존 Alert CSS pointer-events 1건 |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 75개 위반 0건, FilterChip과 FilterChipGroup 6개 스토리 너비 360, 1280 모두 0건 |
| 시안 값 | 칩 높이 40, 여백 0 14 0 8, 모서리 full, 글자 16 500, 아이콘과 로고 20, 간격 8, 선택 안 됨 테두리 gray 30, 배경 white, 글자 gray 80, 선택됨 테두리 1px blue 70과 inset 1px, 배경 blue 10, 글자 gray 90 |
| 선택 전환 크기 | 선택 안 됨과 선택됨 너비 같음 |
| 상태 | Playwright 1.32.3의 Chromium 112와 WebKit 16.4 기준, hover 테두리 1px blue 70과 inset 1px blue 70, 배경 white, 글자 gray 80, 크기 변화 없음, active 테두리 hover와 같음, 배경 gray 10, 크기 변화 없음, hover 테두리와 선택됨 테두리 같음, 선택됨은 hover와 active에서 값 유지, border-color와 box-shadow 전환 0.2s |
| 포커스 링 | Chromium 112는 Tab, WebKit 16.4는 Option+Tab 기준, 2px solid blue 70, outline-offset -5px, 위쪽 가운데 픽셀 기준 선택됨 칩은 테두리 2px, 간격 1px, 링 2px 순서, 선택 안 됨 칩은 테두리 1px, 간격 2px, 링 2px 순서, 6개 칩 모두 그룹 안에서 칩과 링 잘림 없음, 브라우저 기본 포커스 스크롤 후 1px 넘게 잘린 칩만 이동, Chromium 112는 4번째 칩을 기본 포커스 스크롤로 가운데 정렬해 이동 없음, 6번째 칩 자가상표는 기본 포커스 스크롤 후 잘린 상태라 끝 여백 15.83 위치로 이동, WebKit 16.4는 기본 포커스 스크롤 후 4번째부터 6번째 칩이 끝 여백 15.55~15.94 위치에 표시, 포커스 시 칩과 그룹 크기 변화 없음, 마우스와 터치 포커스는 :focus-visible 아님, 이동 없음, 픽셀 결과는 Chromium 112와 WebKit 16.4 같음 |
| 동작 줄이기 | 칩 스타일은 동작 줄이기 설정과 관계없이 같음, active 크기 변화 없음, 칩 선택 시 애니메이션 없이 이동, Chromium 112와 WebKit 16.4 같음 |
| svg 변환 | 아이콘 currentColor, 너비와 높이 없음, 색은 칩 글자색과 같음, 로고 viewBox와 id 유지, 원래 색 유지, Next 빌드와 Storybook 모두 확인 |
| 접근성 속성 | 칩 type="button", aria-pressed, 그룹 role="group"과 aria-label, 아이콘과 로고 aria-hidden, 중복 id 없음 |
| 그룹 | 너비 360, 여백 16, 간격 6, scroll-padding 16, 스크롤바 숨김, 스냅 없음, overscroll-behavior-x none, 브랜드와 충전 타입 순서와 기본 선택 일치 |
| 화면 너비별 여백 | 767은 16, 768과 1023은 24, 1024는 32, padding과 scroll-padding 같음 |
| 처음 표시 | 기본 선택 S-OIL은 보이는 영역 안이라 이동 없음, 선택한 칩이 scroll-padding 영역 안 8px 위치이거나 0.5px 잘린 경우 이동 없음, 3px 잘린 경우 끝 여백 15.98, 자가상표 선택 시 끝 여백 15.78 위치로 이동 |
| 칩 선택 시 이동 | scroll-padding 영역 안 8px 위치와 1px 이하로 잘린 칩은 이동 없음, 1px 넘게 잘린 칩은 잘린 쪽 끝 여백 15.88~16.89 위치로 이동, 길게 누른 뒤 클릭은 일반 클릭과 같은 끝 여백 Chromium 112 15.97, WebKit 16.4 15.94, 세로 스크롤 변화 없음, 여러 개 선택 유지, Chromium 112와 WebKit 16.4 같은 판정 |
| 드래그 | Playwright 1.32.3의 Chromium 112와 WebKit 16.4 기준, 60px 드래그 시 60px 스크롤, 5px 이동은 클릭, 6px 이상 드래그 후 click 이벤트 1회 발생과 클릭 1회 무시, 다음 마우스 클릭 정상, 드래그 후 click을 차단해 click 미발생을 재현하면 다음 마우스 클릭, 터치 탭, Enter, Space 모두 정상, 글자 선택 없음, 터치 포인터 무시, 영역 밖에서 버튼을 놓은 뒤 이동 시 스크롤 없음, 드래그 후 click 대상은 Chromium 그룹, WebKit 칩 |
| WebKit 16.4 | Next 임시 페이지에서 스타일, svg 변환, 여백, 처음 표시, 칩 선택 시 이동, 드래그, 동작 줄이기 확인, 오류 0건, Storybook 11.1 미리보기는 WebKit 16.4에서 Storybook 자체 오류로 렌더링 불가, 임시 페이지는 확인 후 삭제 |
| Firefox 111 | 실행 환경 없음, 미확인 |
| 기존 컴포넌트 | 버튼 4종 [결과] 값과 상태 색, Alert 애니메이션, 닫힘, 포커스, 스크롤, Tab 캡슐 이동, 포커스 링, addon-a11y 결과가 이전 확인과 같음 |

사용자 확인 항목
| 항목 | 기기 |
| 칩 누름 상태 표시 | iOS Safari |
| 터치 가로 스크롤 | iOS Safari |
