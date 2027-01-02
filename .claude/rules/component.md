# 컴포넌트 공통 기준

## 기준 문서
- 시안: docs/design/near-fuel-design.zip
- 토큰: src/styles/ 아래 color, typography, variables
- 규칙: .claude/rules/
- 새 컴포넌트의 기본 상태는 시안 값 그대로, 이미 만든 컴포넌트는 현재 코드 값 우선, 지시문에 따로 적은 값은 지시문 기준 적용

## 최소 지원 브라우저
- 대상: package.json browserslist, 버전과 출시 연월은 README 8.6 기준
- Firefox는 지원 대상과 확인 대상에서 제외, 문서에 Firefox 기록 금지, 작성 시 Firefox에서 화면이 깨지지 않는 범위로 작성
- 대조 대상: 새로 쓰거나 바꾼 CSS 속성과 값, HTML 요소와 속성, JS API 전체
- 근거: MDN 호환성 표 또는 caniuse 링크
- 미지원 시 대체 방법 적용, 대체 불가 시 작성하지 않고 완료 보고에 포함
- 표 열: 항목, 안 되는 브라우저, 사용 기준, 근거
- 항목 이름: 기능 이름, 기능 기본 지원 버전과 다른 값이나 조건만 값이나 조건까지 적어 별도 행, 사용 위치 기록 금지, SVG 요소와 SVG 속성만 이름 앞에 SVG 표기
- 버전 형식: 브라우저 이름, 버전, 출시 연월, 예: Chrome 121 2024.01 출시
- 브라우저 순서: Chrome, Edge, Safari, iOS Safari, 삼성 인터넷
- 기록 대상: 대상 버전 중 하나라도 미지원이거나 부분 지원인 항목만 아래 표에 기록, 컴포넌트 문서에 기록 금지
- 대상 버전에서 모두 지원되는 항목은 표와 완료 보고에 기록 금지
- 작업 전 아래 표의 사용 기준 확인, 사용 금지 항목은 작성 금지

### 미지원, 부분 지원 항목 표
| 항목 | 안 되는 브라우저 | 사용 기준 | 근거 |
| --- | --- | --- | --- |
| overscroll-behavior | Chrome, Safari, iOS Safari, 삼성 인터넷 부분 지원 | 사용 가능, 스크롤할 내용이 없는 스크롤 영역에는 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| overscroll-behavior: contain, none | Chrome, Safari, iOS Safari, 삼성 인터넷 부분 지원 | 사용 가능, 스크롤할 내용이 없는 스크롤 영역에는 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| overscroll-behavior-x | Chrome, Safari, iOS Safari, 삼성 인터넷 부분 지원 | 사용 가능, 스크롤할 내용이 없는 스크롤 영역에는 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x |
| scrollbar-color | 대상 버전 모두 미지원, 지원 시작은 Chrome 121 2024.01 출시, Edge 121 2024.01 출시, Safari 26.2 2025.12 출시, iOS Safari 26.2 2025.12 출시, 삼성 인터넷 25.0 2024.04 출시 | 단독 사용 금지, ::-webkit-scrollbar 함께 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color |
| scrollbar-width | 대상 버전 모두 미지원, 지원 시작은 Chrome 121 2024.01 출시, Edge 121 2024.01 출시, Safari 18.2 2024.12 출시, iOS Safari 18.2 2024.12 출시, 삼성 인터넷 25.0 2024.04 출시 | 단독 사용 금지, ::-webkit-scrollbar 함께 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width |
| resize | iOS Safari 미지원 | 사용 가능, iOS Safari에서는 크기 조절 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize |
| text-size-adjust | Safari 미지원 | 사용 가능, Safari는 선언 무시, iOS Safari -webkit- 접두사는 빌드에서 추가 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust |
| -webkit-tap-highlight-color | Safari 미지원 | 사용 가능, Safari는 선언 무시 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color |
| -webkit-touch-callout | Chrome, Edge, Safari, 삼성 인터넷 미지원 | iOS Safari를 구분하는 @supports 조건으로만 사용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-touch-callout |
| role, aria-* 속성 | 대상 버전 모두 caniuse 기준 부분 지원 | 사용 가능 | https://caniuse.com/wai-aria |
| focus() preventScroll 옵션 | 삼성 인터넷 미지원 | 사용 가능, 삼성 인터넷은 옵션만 무시하고 포커스 이동은 실행 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| KeyboardEvent.isComposing | Safari, iOS Safari 부분 지원 | 사용 가능, IME 조합을 끝내는 키 입력에서 false 반환 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/isComposing |
| selectstart 이벤트 | iOS Safari 미지원 | 마우스 전용 동작에만 사용, 터치의 글자 선택 방지는 user-select: none 적용 | https://developer.mozilla.org/docs/Web/API/Node/selectstart_event |
| touch-action | Safari caniuse 기준 미지원 | 사용 가능, 터치 입력에만 적용되어 마우스와 트랙패드를 쓰는 Safari에는 영향 없음 | https://caniuse.com/css-touch-action |
| dragstart 이벤트 | 삼성 인터넷 caniuse 기준 미지원 | 마우스 전용 동작에만 사용 | https://caniuse.com/dragndrop |
| text-wrap: balance | 대상 버전 모두 미지원, 지원 시작은 Chrome 114 2023.05 출시, Edge 114 2023.06 출시, Safari 17.5 2024.05 출시, iOS Safari 17.5 2024.05 출시, 삼성 인터넷 23.0 2023.10 출시 | 사용 가능, 미지원 브라우저는 일반 줄바꿈 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap |
| SVG mask 속성 | Chrome, Edge, 삼성 인터넷 부분 지원 | 사용 가능, 같은 문서 안의 mask 요소를 url(#id)로 참조하는 방식만 사용 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/mask |
| text-decoration 단축 속성에 두께, 색 함께 지정 | Safari 16.4, iOS Safari 16.4 미지원, 지원 시작은 Safari 26.2 2025.12 출시, iOS Safari 26.2 2025.12 출시 | 사용 금지, text-decoration에는 선 종류만 작성, 두께와 색은 text-decoration-thickness, text-decoration-color로 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration |
| cursor: default, pointer, not-allowed | iOS Safari 미지원 | 사용 가능, 터치 화면에는 마우스 포인터가 없어 영향 없음 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor |
| ascent-override | Safari 16.4, iOS Safari 16.4 미지원, 지원 시작은 Safari 27.3 2026.12 출시, iOS Safari 27.3 2026.12 출시 | 사용 가능, Safari, iOS Safari는 선언 무시 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/ascent-override |
| descent-override | Safari 16.4, iOS Safari 16.4 미지원, 지원 시작은 Safari 27.3 2026.12 출시, iOS Safari 27.3 2026.12 출시 | 사용 가능, Safari, iOS Safari는 선언 무시 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/descent-override |
| line-gap-override | Safari 16.4, iOS Safari 16.4 미지원, 지원 시작은 Safari 27.3 2026.12 출시, iOS Safari 27.3 2026.12 출시 | 사용 가능, Safari, iOS Safari는 선언 무시 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/line-gap-override |
| link의 imagesrcset 속성 | Safari 16.4, iOS Safari 16.4 미지원, 지원 시작은 Safari 17.2 2023.12 출시, iOS Safari 17.2 2023.12 출시 | 사용 가능, Safari, iOS Safari는 미리 로드하지 않고 img에서 로드 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/link#imagesrcset |
| link rel="icon"의 svg 파일 | Safari 16.4, iOS Safari 16.4 미지원, 지원 시작은 Safari 26 2025.09 출시, iOS Safari 26 2025.09 출시 | 사용 가능, favicon.ico 함께 작성 | https://caniuse.com/link-icon-svg |
| animation-timeline | 대상 버전 모두 미지원, 지원 시작은 Chrome 115 2023.07 출시, Edge 115 2023.07 출시, Safari 26 2025.09 출시, iOS Safari 26 2025.09 출시, 삼성 인터넷 23.0 2023.10 출시 | 사용 금지, 스크롤에 따른 이동은 JS로 계산한 translate로 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline |
| view-timeline | 대상 버전 모두 미지원, 지원 시작은 Chrome 115 2023.07 출시, Edge 115 2023.07 출시, Safari 26 2025.09 출시, iOS Safari 26 2025.09 출시, 삼성 인터넷 23.0 2023.10 출시 | 사용 금지, 스크롤에 따른 이동은 JS로 계산한 translate로 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline |
| animation-range | 대상 버전 모두 미지원, 지원 시작은 Chrome 115 2023.07 출시, Edge 115 2023.07 출시, Safari 26 2025.09 출시, iOS Safari 26 2025.09 출시, 삼성 인터넷 23.0 2023.10 출시 | 사용 금지, 스크롤에 따른 이동은 JS로 계산한 translate로 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range |
| timeline-scope | 대상 버전 모두 미지원, 지원 시작은 Chrome 116 2023.08 출시, Edge 116 2023.08 출시, Safari 26 2025.09 출시, iOS Safari 26 2025.09 출시, 삼성 인터넷 24.0 2024.01 출시 | 사용 금지, 스크롤에 따른 이동은 JS로 계산한 translate로 작성 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope |

## CSS 변수 이름
- 형식: --컴포넌트-상태-대상-속성, 최대 4단어
- 컴포넌트: 컴포넌트 이름을 소문자로 붙여 한 단어
- 상태: hover, active, disabled, selected 등, 없으면 생략
- 대상: text, icon, bg, border 등, 컴포넌트 자체면 생략
- 속성: color, size, gap, radius 등
- 선언 위치: 컴포넌트 최상위
- 커스텀: 추가 클래스에서 변수 값만 변경

| 컴포넌트 | 첫 칸 | 컴포넌트 | 첫 칸 |
|---|---|---|---|
| BoxButton | button | PageTitle | pagetitle |
| TextButton | button | UpdateInfo | updateinfo |
| CircleButton | button | StationItem | stationitem |
| TileButton | button | Skeleton | skeleton |
| CapsuleButton | button | Empty | empty |
| MoreButton | button | Alert | alert |
| Tab | tab | ListPanel | listpanel |
| FilterChip | filterchip | Search | search |
| Select | select | Map | map |
| MapMarker | mapmarker | MyLocation | mylocation |
| Gnb | gnb | Hero | hero |
| About | about | SideProject | sideproject |
| Archive | archive | Contact | contact |
| Footer | footer | ContactToast | contacttoast |
| not-found 화면 | notfound | NearFuel | nearfuel |
| RemainingTime | remainingtime | | |

| 종류 | 예시 |
|---|---|
| 크기 | --button-height, --empty-icon-size |
| 간격 | --button-padding-right, --empty-icon-margin |
| 색 | --button-text-color, --button-border-color |
| 상태 색 | --button-hover-border-color, --button-disabled-text-color |
| 동작 | --select-arrow-rotate, --select-list-visibility |

## 옵션, 상태 표시
| 구분 | 방식 | 예 |
|---|---|---|
| 옵션, props로 정해지는 값 | data 속성 | data-variant="secondary", data-size="s", data-type="error", data-bordered, data-no-shrink |
| 동작으로 바뀌는 상태 | is- 클래스 | is-playing, is-opened, is-selected, is-active |
| 비활성 | button은 disabled 속성, a는 aria-disabled 속성 | disabled, aria-disabled="true" |
| 바깥에서 하는 커스텀 | className | 사용하는 곳의 추가 클래스, 최상위에만 전달 |

- data 속성은 기본값이 아닐 때만 출력, boolean은 true일 때만 출력
- 셀렉터: 컴포넌트 클래스 하나 + data 속성, 상태 클래스는 대상 클래스와 결합, 예: .box-button[data-size='s'], .icon.is-playing

## 변수
- 이름: 위 CSS 변수 이름 기준, -- 뒤 하이픈으로 나뉜 단어는 최대 4개, 예: --a-b-c-d, 공통 mixin을 쓰는 묶음은 묶음 공통 이름 사용
- Sass 값: 각 컴포넌트 .module.scss 안에 내부 변수 $-base map 하나만 선언, 개별 Sass 변수와 지역 변수 작성 금지, 작성할 키가 없으면 $-base 생략
- $-base 키: 두 곳 이상에서 쓰는 값과 상태, 옵션에 따라 바뀌는 값만 작성, 한 곳에서만 쓰는 값은 그 속성에 직접 작성, 직접 작성하는 값도 색, 모서리, z-index처럼 토큰이 있는 값은 토큰 사용
- 상태, 옵션에 따라 바뀌는 값: 속성 이름 키 아래 'default'와 상태, 옵션 이름의 하위 map으로 작성, 예: 'track-color': ('default': transparent, 'scrollable': map.get(color.$gray, '10')), 하위 map에는 'default'와 다른 값만 작성, 같은 값 중복 금지
- CSS 변수로 출력하는 키는 CSS 변수 이름에서 컴포넌트 이름을 뺀 부분, 예: 키 border-color는 변수 --{컴포넌트}-border-color
- CSS 변수: 상태, 옵션에 따라 바뀌는 값만 출력, 최상위 클래스에서 'default' 값으로 선언, 상태, 옵션 규칙에서 같은 이름의 변수만 해당 값으로 다시 선언
- CSS 변수 값에 map.get을 쓸 때 #{}로 감싸서 출력
- 다른 값에서 나오는 값은 숫자로 풀어 쓰지 않고 $-base 키나 mixin 인자로 계산식 작성
- 한 컴포넌트에서만 쓰는 값으로 _variables.scss 전역 변수 작성 금지
- 여러 컴포넌트에서 함께 바뀌어야 하는 값은 src/styles/의 공통 변수 하나로 작성, 예: typo.$page-title-line-height
- 부모 요소에 선언한 속성을 자식이 상속받는 방식과 currentcolor로 다른 요소의 색을 따라가는 방식 금지, global.scss의 html, body 기본값은 예외로 상속 적용, 컴포넌트에서 같은 값 다시 선언 금지
- var() 대체값은 공통 mixin에서 공통 기본값을 지정할 때만 사용, 미지원 단위의 같은 속성 2줄 선언은 대상 아님
- 공통 mixin: 묶음 전체가 쓰는 값만 작성, 일부 컴포넌트만 쓰는 값은 그 컴포넌트에서 선언, global.scss 초기화에 있는 선언 다시 작성 금지
- transition은 속성이 바뀌는 그 요소에 선언
- 브레이크포인트 값은 src/constants/breakpoint.ts에서만 수정, SCSS는 v.$breakpoint와 화면 구분 mixin, TS와 TSX는 BREAKPOINT 사용, 숫자 직접 작성 금지
- 이미지 sizes 계산용 너비는 src/constants/image-width.ts에 작성, 같은 너비가 SCSS에도 있으므로 변경 시 함께 수정
- 목록 패널 너비는 src/styles/abstracts/_variables.scss의 $near-width list-panel과 src/constants/list-panel.ts의 LIST_PANEL_WIDTH에 있으므로 변경 시 함께 수정
- 폼 입력 제한 값은 src/constants/contact.ts에 작성, 화면과 서버 검사에서 같은 값 사용
- 한 컴포넌트에서만 사용하는 상수는 컴포넌트 파일에 유지

## 색
- 시안 색상 코드는 src/styles/base/_color.scss의 같은 값 토큰으로 변환, 직접 쓴 색상 코드 금지, 사용자가 확정한 BoxButton primary 비활성 색은 예외
- 지도 위에 표시하는 요소의 배경은 hover, active 상태에서도 불투명 색 사용

## 그림자
- 효과용 box-shadow 금지, 테두리 대체용 inset만 허용

## 바깥 여백
- 화면 좌우, 위아래 여백은 화면 작업 때 사용하는 곳에서 지정

## 가로 넘침
- 메인 페이지의 가로 넘침은 page.module.scss의 container에서 position: relative와 overflow-x: clip으로 방지
- 섹션 최상위 요소에 overflow: hidden 사용 금지, 안쪽 요소의 position: sticky가 동작하지 않음
- 섹션 안쪽에서 스크롤 영역을 만들거나 이미지를 자르는 용도의 overflow는 사용 가능
- 가로 스크롤 영역 안에 position: absolute 요소나 sr-only를 넣을 때는 스크롤 영역 안쪽 부모에 position: relative 작성

## layer
| layer | 순서 | 대상 |
|---|---|---|
| reset | 1 | global.scss의 리셋과 전역 기본 스타일 |
| ui | 2 | 다른 컴포넌트가 가져다 쓰는 작은 컴포넌트: 버튼, SvgIcon, Tab, FilterChip, Select, UpdateInfo, RemainingTime, Skeleton, MapMarker, MyLocation |
| components | 3 | ui를 조합하는 컴포넌트: About, Alert, Archive, Contact, ContactToast, Empty, Footer, Gnb, Hero, ListPanel, Map, PageTitle, Search, SideProject, StationItem |
| layer 밖 | 최우선 | 화면 스타일, 스토리 전용 클래스 |

- 순서 선언: @layer reset, ui, components;는 global.scss 맨 위에 한 번만 작성
- @font-face: layer 밖에 유지
- 컴포넌트 .module.scss: @use, map, 변수는 layer 밖, 스타일 규칙은 대상에 맞는 @layer ui { } 또는 @layer components { } 안에 작성
- 조합 컴포넌트에서 ui 컴포넌트를 커스텀하는 클래스: @layer components { } 안에 작성
- 스토리 전용 .module.scss: layer 밖에 작성

## README 동기화
- README에 소스가 실린 파일을 수정하면 README 소스도 같은 내용으로 변경
- README에 훅, 컴포넌트의 목록과 소스 새로 추가 금지
- README 폴더 구조의 src는 바로 아래 폴더까지만 작성
- README에 항목을 추가하면 번호별로 details로 묶고 기본값은 접힘
- 새 컴포넌트 추가 시 이 문서의 CSS 변수 이름 표, layer 표 갱신
- README는 세팅, 인수인계에 필요한 내용만 작성, 컴포넌트별 값과 예외는 컴포넌트 문서에 작성