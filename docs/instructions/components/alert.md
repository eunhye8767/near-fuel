얼럿 컴포넌트를 만들고, 필요한 공통 훅과 layer 구성을 추가해 줘.

[0. 지시문 저장]
- 이 지시문 전체를 docs/instructions/components/alert.md로 저장, 문구 그대로
- 작업 완료 후 같은 파일 맨 아래에 [결과] 항목으로 보고 내용 추가

[기준]
- 시안: docs/design/near-fuel-design.zip, V2GasNoLocPopup
- 규칙: README "11. 코딩 컨벤션", button.md [공통 기준], [변수 이름]
- 아래 값은 시안과 달라도 이 문서 기준 적용: 너비, 여백, 간격, 스크롤바

[1. layer 구성 변경]
- 순서 선언을 @layer reset, ui, components;로 변경
| layer | 대상 |
| reset | global.scss 리셋 |
| ui | 다른 컴포넌트가 가져다 쓰는 작은 컴포넌트: 버튼 4종, SvgIcon |
| components | ui를 조합하는 컴포넌트: Alert부터 |
| layer 밖 | 화면 스타일, 스토리 전용 클래스 |
- 버튼 4종, SvgIcon의 @layer components를 @layer ui로 변경, 스타일 값 변경 금지
- 조합 컴포넌트에서 ui 컴포넌트를 커스텀하는 클래스는 components layer 안에 작성
- README 11.3, button.md의 layer 표기를 함께 변경

[2. 공통 훅]
| 훅 | 위치 | 역할 |
| useFocusTrap | src/hooks/useFocusTrap.ts | 활성화 시 지정한 요소로 포커스 이동, Tab·Shift+Tab을 영역 안에서 순환, 비활성화 시 활성화 전 포커스 요소로 복귀 |
| useEscapeKey | src/hooks/useEscapeKey.ts | 활성화 상태에서 Esc 키 입력 시 전달받은 함수 실행 |
| useScrollLock | 기존 훅 | 얼럿이 열려 있는 동안 뒤 화면 스크롤 막기 |
- 두 훅은 Alert 외 다른 모달에서도 쓰는 범용 훅으로 작성
- 이벤트 해제는 useEffect 정리 함수로 처리
- README 훅 항목에 두 훅의 소스와 사용법 추가

[3. Alert 컴포넌트]
- 위치: src/components/alert/Alert.tsx, Alert.module.scss, Alert.stories.tsx
- props: open, onClose, title, description, onConfirm, closeLabel 기본값 '닫기', confirmLabel
- 출력: open일 때 body 바로 아래에 portal로 출력, 닫힘 애니메이션이 끝난 뒤 제거
- 구조: 딤 > 얼럿 > 헤더 제목, 바디 내용, 푸터 버튼 2개
- 버튼: 닫기는 Button default, 확인은 Button primary, 버튼 1개인 경우는 이번 작업 제외
- 확인 버튼 ref: a와 button에 함께 전달되는 ButtonBase ref 타입 RefCallback<HTMLElement> 유지, ref 객체 대신 함수 ref로 전달

[4. 스타일]
| 항목 | 값 |
| 딤 | color.$surface 'dim', 화면 전체 고정, 얼럿 가운데 정렬 |
| 얼럿 너비 | 90vw, 최대 360 |
| 얼럿 높이 | 최소 200, 최대 90dvh |
| 얼럿 여백 | 상하좌우 24 |
| 얼럿 모양 | 모서리 v.$radius 'xl', 배경 white |
| 영역 배치 | 헤더, 바디, 푸터 세로 배치, 전체 gap 12 |
| 푸터 | 위 여백 12 추가, 버튼 간격 8, 두 버튼 같은 너비 |
| 제목 | typo.body('xl', 'bold'), color.$text 'default', 가운데 정렬 |
| 내용 | typo.body('m'), color.$text 'muted', 가운데 정렬 |
| 줄바꿈 | 제목과 내용 모두 단어 단위 줄바꿈, 긴 문자열은 영역 안에서 줄바꿈 |
- 변수는 --alert-*, 버튼과 같은 map 구조로 선언

[5. 높이와 스크롤]
- 내용이 많아 얼럿이 최대 높이를 넘으면 바디 영역만 세로 스크롤, 헤더와 푸터는 고정
- 화면이 낮아 얼럿이 최소 높이 200보다 작아져야 하면, 얼럿은 200 유지하고 딤 영역 전체가 세로 스크롤
- 바디 스크롤 끝이나 스크롤할 내용이 없을 때 딤으로 스크롤 연결, 딤 스크롤 끝에서 뒤 화면으로 연결 방지
- 바디 스크롤바 자리는 내용 길이와 관계없이 항상 확보
- 바디 오른쪽 배치: 내용 | 간격 8 | 스크롤바 8 | 얼럿 끝까지 8, 글자 기준 좌우 여백 24로 같게
- 스크롤바: 굵기 8, 막대 color.$gray '60', 막대 모서리 full
- 트랙: 스크롤 없을 때 투명, 스크롤 있을 때 color.$gray '10'
- 스크롤 여부: ResizeObserver로 바디의 scrollHeight와 clientHeight를 비교해 바디에 is-scrollable 클래스 추가·제거
- is-scrollable일 때 바디에 tabindex="0", 키보드 스크롤 가능
- Firefox는 scrollbar-width: thin, scrollbar-color로 색만 지정

[6. 애니메이션]
- 열림: 딤 투명도 0에서 1, 얼럿 가운데 기준 크기 0.95에서 1과 투명도 0에서 1, 0.2초
- 닫힘: 열림의 반대
- 동작 줄이기 설정 시 크기 변화 없이 투명도만 변경

[7. 동작과 접근성]
- 닫힘: 딤 클릭, Esc 키, 닫기 버튼, 얼럿 내부 클릭은 닫히지 않음
- 확인 버튼: onConfirm 실행
- 얼럿: role="dialog", aria-modal="true", 제목 aria-labelledby, 내용 aria-describedby
- 열릴 때 포커스는 확인 버튼, 포커스 순환은 얼럿 안에서만
- 닫히면 얼럿을 연 요소로 포커스 복귀
- 닫힘 애니메이션 중 inert와 pointer-events: none으로 클릭, 포커스 차단

[8. 스토리]
- title "Components/Alert", layout centered
- 기본 예시: 버튼을 눌러 얼럿 열기, 제목 "위치 권한이 꺼져 있습니다.", 내용 시안 문구, confirmLabel "주소 검색", onConfirm은 console.log('주소 검색')
- 긴 내용 예시: 바디 스크롤 확인용
- 선택형 옵션과 boolean은 컴포넌트 기본값과 같은 값을 meta.args에 지정
- 임시 스토리의 Alert 항목 삭제

[9. 문서]
- alert.md [결과]: 시안 값과 적용 값 표, CSS 변수 목록, 명도 대비 표, 추가·수정 파일 목록
- README 폴더 구조에 src/components/alert/, 새 훅 반영

[중단 조건]
- 위 기준대로 구현되지 않는 부분은 작성하지 말고 보고

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 딤 | 전체 고정, 가운데 정렬, 배경 rgba(0,0,0,0.4), z-index 3000 | 전체 고정, 가운데 정렬, color.$surface 'dim', 3000 |
| 얼럿 너비 | 100%, 화면 좌우 여백 24 | 90vw, 최대 fn.rem(360) |
| 얼럿 높이 | 지정 없음 | 최소 fn.rem(200), 최대 90dvh |
| 얼럿 여백 | 위 28, 좌우 20, 아래 20 | fn.rem(24) |
| 얼럿 모서리, 배경 | 16, #FFFFFF | v.$radius 'xl', color.$surface 'white' |
| 제목 | 20px 700, 줄 높이 1.4, #1D232B, 가운데 정렬 | typo.body('xl', 'bold'), color.$text 'default', 가운데 정렬 |
| 내용 | 16px, 줄 높이 1.5, #5A6B87, 가운데 정렬 | typo.body('m'), color.$text 'muted', 가운데 정렬 |
| 제목과 내용 간격 | 10 | fn.rem(12) |
| 내용과 버튼 간격 | 24 | gap fn.rem(12), 푸터 위 여백 fn.rem(12) |
| 버튼 간격, 너비 | 8, 같은 너비 | fn.rem(8), 같은 너비 |
| 버튼 | 높이 48, 모서리 8 | Button default, Button primary, 높이 48, 모서리 6 |
| 바디 스크롤바 | 없음 | 굵기 fn.rem(8), 간격 fn.rem(8), 막대 color.$gray '60', 트랙 투명, 스크롤 시 color.$gray '10' |
| 애니메이션 | 없음 | 0.2s, 투명도 0과 1, 크기 0.95와 1 |

CSS 변수 목록
| 구분 | 변수 |
| 크기와 배치 | --alert-width, --alert-min-height, --alert-max-height, --alert-padding, --alert-gap, --alert-radius, --alert-z-index |
| 색 | --alert-bg-color, --alert-dim-bg-color, --alert-title-color, --alert-text-color |
| 푸터 | --alert-footer-margin, --alert-footer-gap |
| 스크롤바 | --alert-scrollbar-gap, --alert-thumb-color, --alert-track-color, --alert-scrollable-track-color |
| 애니메이션 | --alert-duration |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 제목 gray 90, 배경 white | 15.82 | 4.5 | 통과 |
| 내용 gray 70, 배경 white | 5.40 | 4.5 | 통과 |
| 닫기 버튼 글자 gray 90, 배경 white | 15.82 | 4.5 | 통과 |
| 확인 버튼 글자와 테두리 blue 70, 배경 white | 4.51 | 4.5 | 통과 |
| 스크롤 막대 gray 60, 트랙 gray 10 | 3.93 | 3 | 통과 |
| 스크롤 막대 gray 60, 배경 white | 4.56 | 3 | 통과 |

추가한 파일
| 파일 | 내용 |
| alert.md | 지시문, 결과 |
| Alert.tsx, Alert.module.scss, Alert.stories.tsx | 얼럿 컴포넌트, 스타일, 기본 예시와 긴 내용 예시 |
| useFocusTrap.ts | 포커스 이동, 순환, 복귀 훅 |
| useEscapeKey.ts | Esc 키 훅 |

수정한 파일
| 파일 | 내용 |
| global.scss | layer 순서를 reset, ui, components로 변경, button 규칙에 touch-action: manipulation, user-select: none과 주석 추가 |
| _button.scss | base mixin에 touch-action: manipulation, user-select: none과 주석 추가 |
| _mixins.scss | scrollbar mixin에 $overscroll 인수 추가, 기본값 none |
| 버튼 4종 .module.scss, SvgIcon.module.scss | @layer components를 @layer ui로 변경 |
| ButtonBase.tsx | ref 타입 RefCallback<HTMLElement> 추가, 확인 버튼 포커스에 사용 |
| components.ts | 임시 스토리의 Alert 항목 삭제 |
| 임시 스토리 Alert.stories.tsx | 삭제 |
| .storybook/main.ts | storySorts로 사이드바 분류 순서 지정 |
| .storybook/preview.ts | parameters.options.storySort 삭제 |
| README.md | layer 표기, 훅 2개의 용도와 사용법과 소스, 폴더 구조, global.scss, main.ts, preview.ts 소스 갱신 |
| button.md | layer 표기, [공통 기준]에 글자 선택, 터치 동작 항목 추가, [결과] 수정한 파일 표 정리 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Chrome 159 headless, 터치 스크롤은 Chrome DevTools Protocol 터치 에뮬레이션 |
| pnpm build, pnpm lint, pnpm lint:css, tsc | 통과 |
| W3C CSS 검사 | 로컬 css-validator, Storybook 빌드와 Next 빌드 CSS 13개 파일, 기본 프로필 CSS Level 3 + SVG 오류 0건, CSS Level 3 프로필은 검사기 속성 목록에 pointer-events가 없어 Alert CSS 오류 1건 |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 69개 위반 0건, Alert Default와 LongContent 너비 360, 600, 1000, 1280에서 닫힘, 열림 모두 0건 |
| 버튼 4종 스토리 | button.md [결과] 시안 값 10개 버튼, [상태 색] 7개 행의 기본, hover, active, disabled 모두 일치 |
| 열림, 닫힘 애니메이션 | 딤 투명도 0에서 1, 얼럿 투명도 0에서 1과 크기 0.95에서 1, 0.2초, 닫힘은 반대 |
| 동작 줄이기 설정 | 딤과 얼럿 모두 투명도 애니메이션만 실행, 크기 변화 없음 |
| 닫힘 | 딤 클릭, Esc 키, 닫기 버튼으로 닫힘, 얼럿 안 클릭과 얼럿 안에서 누른 채 딤에서 뗀 경우 열림 유지 |
| 닫힘 중 클릭 | 닫기 직후 확인 버튼 위치 클릭 시 onConfirm 미실행, inert 속성을 제거한 상태에서도 미실행, 대조로 pointer-events를 auto로 바꾸면 1회 실행 |
| 닫힘 후 제거 시점 | 애니메이션 종료와 DOM 제거 차이 1~3ms, 동작 줄이기 설정도 같음 |
| 포커스 | 열릴 때 확인 버튼, Tab과 Shift+Tab이 얼럿 안에서 순환, LongContent는 바디 포함 순환, 닫히면 열기 버튼으로 복귀 |
| 바디 스크롤 | LongContent 얼럿 높이 720으로 90dvh, 바디만 스크롤, 바디 스크롤 시 헤더와 푸터 위치 변화 없음, is-scrollable과 tabindex="0" 추가, 트랙 gray 10, Default는 트랙 투명, tabindex 없음 |
| 바디 스크롤 끝 | LongContent에서 휠과 터치 모두 바디 먼저 스크롤, 바디 끝에서 추가 입력 시 딤 스크롤 0, 뒤 화면 위치 변화 없음 |
| 스크롤바 배치 | 굵기 8, 내용과 스크롤바 간격 8, 스크롤바와 얼럿 끝 간격 8 |
| 낮은 화면 | 화면 높이 180에서 얼럿 높이 200 유지, 딤 빈 곳과 제목 위는 휠과 터치 모두 딤 스크롤 20, 바디 위는 바디 스크롤 끝 다음 입력부터 딤 스크롤 20, 바디 스크롤 양은 Default 10, LongContent 922 |
| 기존 mx.scrollbar 사용처 | src 안 사용처는 Alert .body 1곳, $overscroll 인수를 생략하면 overscroll-behavior: none 출력 |
| 내용 배치 | 너비 360, 1280에서 Default, LongContent 모두 제목과 내용 좌우 여백 24, 가운데 정렬 |
| 뒤 화면 스크롤 | 열린 동안 위치 고정, 휠 입력 무시, 닫힌 뒤 기존 위치 복원 |
| 버튼 터치 동작 | button 태그 Button, a 태그 TileButton, Alert 열기 버튼 모두 touch-action manipulation, user-select none, 빌드 CSS에 -webkit-user-select 포함 |
| 스토리 배치 | 1280x800, 360x640에서 Alert 열기 버튼 화면 가운데, 딤은 body 바로 아래에서 화면 전체, 얼럿은 화면 가운데 |
| 사이드바 순서 | Storybook 새로 실행 후 사이드바 최상위 Foundation, Components, Pages 순서 |
| 주석 | global.scss, _button.scss, README 8.8.1 global.scss 소스 모두 // 두 번 탭 확대 방지, // 길게 누를 때 글자 선택 방지로 일치 |

최소 지원 브라우저
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| align-items | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| animation | Chrome 43, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation |
| animation-name 여러 값 | Chrome 43, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-name |
| appearance: none | Chrome 84, Edge 84, Firefox 80, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance |
| background | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background |
| background-color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| border | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border |
| border-collapse | Chrome 1, Edge 12, Firefox 1, Safari 1.1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse |
| border-color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color |
| border-radius | Chrome 4, Edge 12, Firefox 4, Safari 5, iOS Safari 4.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| box-sizing | Chrome 10, Edge 12, Firefox 29, Safari 5.1, iOS Safari 6, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing |
| color | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color |
| cursor | Chrome 1, Edge 12, Firefox 1, Safari 1.2, iOS Safari 13.4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor |
| display: flex | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex | Chrome 29, Edge 12, Firefox 22, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex |
| flex-flow | Chrome 29, Edge 12, Firefox 28, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| flex-shrink | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink |
| font | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font |
| font-family | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family |
| font-size | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size |
| font-weight | Chrome 2, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight |
| gap, flex 레이아웃 | Chrome 84, Edge 84, Firefox 63, Safari 14.1, iOS Safari 14.5, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap |
| height | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| inset | Chrome 87, Edge 87, Firefox 66, Safari 14.1, iOS Safari 14.5, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset |
| justify-content | Chrome 29, Edge 12, Firefox 20, Safari 9, iOS Safari 9, 삼성 인터넷 2.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| letter-spacing | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing |
| line-height | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height |
| list-style | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style |
| margin | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin |
| margin-right | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-right |
| margin-top | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top |
| max-height | Chrome 1, Edge 12, Firefox 1, Safari 1.3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height |
| max-width | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width |
| min-height | Chrome 1, Edge 12, Firefox 3, Safari 1.3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height |
| min-width | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width |
| opacity | Chrome 1, Edge 12, Firefox 1, Safari 2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity |
| outline | Chrome 94, Edge 94, Firefox 88, Safari 16.4, iOS Safari 16.4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline |
| outline-offset | Chrome 1, Edge 15, Firefox 1.5, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset |
| overflow | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow |
| overflow 값 2개 | Chrome 68, Edge 79, Firefox 61, Safari 13.1, iOS Safari 13.4, 삼성 인터넷 10.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow |
| overflow-wrap: anywhere | Chrome 80, Edge 80, Firefox 65, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 13.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap |
| overscroll-behavior | Chrome 63 부분 지원, Edge 18, Firefox 59 부분 지원, Safari 16 부분 지원, iOS Safari 16 부분 지원, 삼성 인터넷 8.0 부분 지원 | 부분 지원, Edge 외 대상 버전은 스크롤할 내용이 없는 스크롤 영역에 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| overscroll-behavior: contain | Chrome 63, Edge 79, Firefox 59, Safari 16, iOS Safari 16, 삼성 인터넷 8.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| overscroll-behavior: none | Chrome 63, Edge 79, Firefox 59, Safari 16, iOS Safari 16, 삼성 인터넷 8.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| padding | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding |
| padding-right | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-right |
| pointer-events: none | Chrome 1, Edge 12, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events |
| position: fixed | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position |
| resize | Chrome 1, Edge 79, Firefox 4, Safari 3, iOS Safari 미지원, 삼성 인터넷 1.0 | iOS Safari 미지원, 속성은 인식하나 동작 안 함 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize |
| scrollbar-color | Chrome 121, Edge 121, Firefox 64, Safari 26.2, iOS Safari 26.2, 삼성 인터넷 25.0 | Firefox 외 대상 버전 미지원, ::-webkit-scrollbar로 대체 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color |
| scrollbar-width | Chrome 121, Edge 121, Firefox 64, Safari 18.2, iOS Safari 18.2, 삼성 인터넷 25.0 | Firefox 외 대상 버전 미지원, ::-webkit-scrollbar로 대체 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width |
| text-align | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align |
| text-decoration | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration |
| text-overflow | Chrome 1, Edge 12, Firefox 7, Safari 1.3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow |
| text-size-adjust | Chrome 54, Edge 79, Firefox 미지원, Safari 미지원, iOS Safari 1 -webkit- 필요, 삼성 인터넷 6.0 | Firefox, Safari 미지원, iOS Safari -webkit- 접두사는 빌드에서 추가 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust |
| top | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top |
| touch-action: manipulation | Chrome 36, Edge 12, Firefox 52, Safari 13, iOS Safari 9.3, 삼성 인터넷 3.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action |
| transform | Chrome 36, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 3.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform |
| transition | Chrome 26, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition |
| user-select | Chrome 54, Edge 79, Firefox 69, Safari 3 -webkit- 필요, iOS Safari 3 -webkit- 필요, 삼성 인터넷 6.0 | 지원, Safari와 iOS Safari -webkit- 접두사는 빌드에서 추가 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select |
| white-space | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space |
| white-space: pre-line | Chrome 1, Edge 12, Firefox 3.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space |
| width | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width |
| word-break: keep-all | Chrome 44, Edge 12, Firefox 15, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break |
| z-index | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index |
| -webkit-tap-highlight-color | Chrome 16, Edge 12, Firefox 미지원, Safari 미지원, iOS Safari 4, 삼성 인터넷 1.0 | Firefox, Safari 미지원, 미지원 브라우저는 선언 무시 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color |
| -webkit-text-fill-color | Chrome 1, Edge 12, Firefox 49, Safari 3, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-fill-color |
| -webkit-touch-callout, @supports 조건 | Chrome 미지원, Edge 미지원, Firefox 미지원, Safari 미지원, iOS Safari 2, 삼성 인터넷 미지원 | iOS Safari 전용, @supports 조건으로만 사용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-touch-callout |
| CSS 변수 선언 | Chrome 49, Edge 15, Firefox 31, Safari 9.1, iOS Safari 9.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| 전체 셀렉터 * | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Universal_selectors |
| 속성 셀렉터 | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors |
| ::before | Chrome 1, Edge 12, Firefox 1.5, Safari 4, iOS Safari 3, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::before |
| ::after | Chrome 1, Edge 12, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after |
| :hover | Chrome 1, Edge 12, Firefox 1, Safari 2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover |
| :active | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active |
| :disabled | Chrome 1, Edge 12, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:disabled |
| :focus-visible | Chrome 86, Edge 86, Firefox 85, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 14.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible |
| :not() | Chrome 1, Edge 12, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not |
| :autofill | Chrome 110, Edge 110, Firefox 86 부분 지원, Safari 15, iOS Safari 15, 삼성 인터넷 21.0 | Firefox 부분 지원, 아이디와 비밀번호 자동 완성 칸만 해당 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:autofill |
| ::-webkit-scrollbar | Chrome 2, Edge 79, Firefox 153, Safari 4, iOS Safari 3, 삼성 인터넷 1.0 | Firefox 111 미지원, scrollbar-width와 scrollbar-color로 대체 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar |
| @layer | Chrome 99, Edge 99, Firefox 97, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 18.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| @keyframes | Chrome 43, Edge 12, Firefox 16, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes |
| @media | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media |
| prefers-reduced-motion | Chrome 74, Edge 79, Firefox 63, Safari 10.1, iOS Safari 10.3, 삼성 인터넷 11.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| any-hover | Chrome 41, Edge 16, Firefox 64, Safari 9, iOS Safari 9, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover |
| any-pointer | Chrome 41, Edge 12, Firefox 64, Safari 9, iOS Safari 9, 삼성 인터넷 4.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer |
| @supports | Chrome 28, Edge 12, Firefox 22, Safari 9, iOS Safari 9, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports |
| @supports selector() | Chrome 83, Edge 83, Firefox 69, Safari 14.1, iOS Safari 14.5, 삼성 인터넷 13.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports |
| calc() | Chrome 26, Edge 12, Firefox 16, Safari 7, iOS Safari 7, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| min() | Chrome 79, Edge 79, Firefox 75, Safari 11.1, iOS Safari 11.3, 삼성 인터넷 12.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/min |
| max() | Chrome 79, Edge 79, Firefox 75, Safari 11.1, iOS Safari 11.3, 삼성 인터넷 12.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/max |
| var() | Chrome 49, Edge 15, Firefox 31, Safari 9.1, iOS Safari 9.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rgba() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/rgb |
| currentcolor | Chrome 1, Edge 12, Firefox 1.5, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value |
| cubic-bezier() | Chrome 16, Edge 12, Firefox 4, Safari 6, iOS Safari 6, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier |
| scale() | Chrome 1, Edge 12, Firefox 3.5, Safari 3.1, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/scale |
| rotate() | Chrome 1, Edge 12, Firefox 3.5, Safari 3.1, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/rotate |
| rem | Chrome 4, Edge 12, Firefox 3.6, Safari 5, iOS Safari 4, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| vw | Chrome 20, Edge 12, Firefox 19, Safari 6, iOS Safari 6, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| vh | Chrome 20, Edge 12, Firefox 19, Safari 6, iOS Safari 6, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| dvh | Chrome 108, Edge 108, Firefox 101, Safari 15.4, iOS Safari 15.4, 삼성 인터넷 21.0 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| inert | Chrome 102, Edge 102, Firefox 112, Safari 15.5, iOS Safari 15.5, 삼성 인터넷 19.0 | Firefox 111 미지원, Firefox 112부터 지원, pointer-events: none으로 클릭 차단 보완 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inert |
| role, aria-modal, aria-labelledby, aria-describedby | Chrome 4, Edge 12, Firefox 2, Safari 4, iOS Safari 3.2, 삼성 인터넷 4 | caniuse 기준 대상 버전 모두 부분 지원 | https://caniuse.com/wai-aria |
| tabindex | Chrome 1, Edge 12, Firefox 1.5, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/tabindex |
| id | Chrome 1, Edge 12, Firefox 32, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/id |
| class | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| button type | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button |
| button disabled | Chrome 1, Edge 12, Firefox 1, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/disabled |
| ResizeObserver | Chrome 64, Edge 79, Firefox 69, Safari 13.1, iOS Safari 13.4, 삼성 인터넷 9.0 | 지원 | https://developer.mozilla.org/docs/Web/API/ResizeObserver |
| ResizeObserver.observe() | Chrome 64, Edge 79, Firefox 69, Safari 13.1, iOS Safari 13.4, 삼성 인터넷 9.0 | 지원 | https://developer.mozilla.org/docs/Web/API/ResizeObserver/observe |
| ResizeObserver.disconnect() | Chrome 64, Edge 79, Firefox 69, Safari 13.1, iOS Safari 13.4, 삼성 인터넷 9.0 | 지원 | https://developer.mozilla.org/docs/Web/API/ResizeObserver/disconnect |
| Element.scrollHeight | Chrome 1, Edge 12, Firefox 21, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/scrollHeight |
| Element.clientHeight | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/clientHeight |
| Element.clientWidth | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/clientWidth |
| Document.body | Chrome 1, Edge 12, Firefox 60, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/body |
| Document.documentElement | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/documentElement |
| Document.activeElement | Chrome 2, Edge 12, Firefox 3, Safari 7, iOS Safari 7, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/activeElement |
| animationend 이벤트 | Chrome 79, Edge 18, Firefox 51, Safari 9, iOS Safari 9, 삼성 인터넷 12.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/animationend_event |
| mousedown 이벤트 | Chrome 2, Edge 12, Firefox 6, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/mousedown_event |
| click 이벤트 | Chrome 1, Edge 12, Firefox 6, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/click_event |
| keydown 이벤트 | Chrome 1, Edge 12, Firefox 6, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keydown_event |
| Event.target | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/target |
| Event.currentTarget | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/currentTarget |
| Event.preventDefault() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/preventDefault |
| Element.querySelectorAll() | Chrome 1, Edge 12, Firefox 3.5, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/querySelectorAll |
| NodeList 펼침 연산 | Chrome 51, Edge 79, Firefox 36, Safari 10, iOS Safari 10, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/API/NodeList |
| HTMLElement.tabIndex | Chrome 1, Edge 18, Firefox 1, Safari 3.1, iOS Safari 2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex |
| Element.getClientRects() | Chrome 2, Edge 12, Firefox 3, Safari 4, iOS Safari 3.2, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/getClientRects |
| Node.contains() | Chrome 16, Edge 12, Firefox 9, Safari 1.1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Node/contains |
| HTMLElement.focus() | Chrome 1, Edge 12, Firefox 1.5, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| focus() preventScroll 옵션 | Chrome 64, Edge 17, Firefox 68, Safari 15, iOS Safari 15.5, 삼성 인터넷 미지원 | 삼성 인터넷 미지원, 옵션 무시 후 포커스 이동은 실행 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| addEventListener() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener |
| removeEventListener() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener |
| KeyboardEvent.key | Chrome 51, Edge 12, Firefox 23, Safari 10.1, iOS Safari 10.3, 삼성 인터넷 5.0 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/key |
| KeyboardEvent.shiftKey | Chrome 1, Edge 12, Firefox 1.5, Safari 1.2, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/shiftKey |
| KeyboardEvent.isComposing | Chrome 56, Edge 79, Firefox 31, Safari 10.1 부분 지원, iOS Safari 10.3 부분 지원, 삼성 인터넷 6.0 | Safari, iOS Safari 부분 지원, IME 조합을 끝내는 키 입력에서 false 반환 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/isComposing |
| Window.innerWidth | Chrome 1, Edge 12, Firefox 1, Safari 3, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/innerWidth |
| Window.scrollY | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/scrollY |
| Window.scrollTo() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/scrollTo |
| style.setProperty() | Chrome 1, Edge 12, Firefox 1, Safari 6, iOS Safari 6, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/CSSStyleDeclaration/setProperty |
| style.removeProperty() | Chrome 1, Edge 12, Firefox 1, Safari 1, iOS Safari 1, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/CSSStyleDeclaration/removeProperty |
| Element.classList | Chrome 22, Edge 16, Firefox 3.6, Safari 7, iOS Safari 7, 삼성 인터넷 1.5 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/classList |
| classList.add(), remove() | Chrome 8, Edge 12, Firefox 3.6, Safari 5.1, iOS Safari 5, 삼성 인터넷 1.0 | 지원 | https://developer.mozilla.org/docs/Web/API/DOMTokenList/add |

사용자 확인 항목
| 항목 | 기기 |
| 바디 스크롤바 굵기와 트랙 색 | iOS Safari |
| 버튼 누름 상태 표시 | iOS Safari |
| 낮은 화면 터치 스크롤 | iOS Safari |
