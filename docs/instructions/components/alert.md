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

[8. 스토리]
- title "Components/Alert", layout fullscreen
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
| global.scss | layer 순서를 reset, ui, components로 변경 |
| 버튼 4종 .module.scss, SvgIcon.module.scss | @layer components를 @layer ui로 변경 |
| ButtonBase.tsx | ref 타입 추가, 확인 버튼 포커스에 사용 |
| components.ts | 임시 스토리의 Alert 항목 삭제 |
| 임시 스토리 Alert.stories.tsx | 삭제 |
| README.md | layer 표기, 훅 2개의 용도와 사용법과 소스, 폴더 구조 |
| button.md | layer 표기 |
