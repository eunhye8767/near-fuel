# Alert

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasNoLocPopup
- 파일: src/components/alert/Alert.tsx, Alert.module.scss, Alert.stories.tsx
- 훅: useFocusTrap, useEscapeKey, useScrollLock
- layer: components

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| open | boolean | 필수 | 열림 상태 |
| onClose | () => void | 필수 | 딤 클릭, Esc 키, 닫기 버튼에서 실행 |
| title | string | 필수 | 제목 |
| description | string | 필수 | 내용, \n 줄바꿈 |
| onConfirm | () => void | 필수 | 확인 버튼 클릭 시 실행 |
| closeLabel | string | '닫기' | 닫기 버튼 문구 |
| confirmLabel | string | 필수 | 확인 버튼 문구 |

## 구조
```
div.dim
└ div.alert role="dialog"
  ├ div.header
  │ └ h2.title
  ├ div.body
  │ └ p.description
  └ div.footer
    ├ BoxButton secondary, 닫기 버튼
    └ BoxButton primary, 확인 버튼
```
- open이 true이면 body 바로 아래에 portal로 출력, 닫힘 애니메이션 종료 후 제거
- 서버 렌더링에서는 출력 없음

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 딤 | 화면 전체 고정, 배경 surface dim black 투명도 40%, z-index dialog 15, 세로 스크롤, overscroll-behavior none, 얼럿 가운데 배치 |
| 얼럿 | 너비 90vw 최대 360, 최소 높이 200, 최대 높이 90dvh, 여백 24, 모서리 radius xl 16, 배경 white, 세로 배치, 간격 12 |
| 헤더, 푸터 | 줄어들지 않음 |
| 제목 | 글자 body xl 20 700, 줄 높이 1.5, 글자색 body 기본값 gray 90, 가운데 정렬, \n 줄바꿈, 긴 문자열 영역 안 줄바꿈 |
| 바디 | 남은 높이 채움, 세로 스크롤 영역 항상 확보, overscroll-behavior --alert-overscroll 기본 none, 내용 오른쪽에 간격 8, 스크롤바 8, 얼럿 끝까지 8 순서로 배치 |
| 바디 스크롤바 | 굵기 8, 막대 gray 60, 막대 최소 길이 30, 트랙 투명, 막대와 트랙 모서리 radius full |
| 내용 | 글자 body m 16 400, 줄 높이 1.5, gray 70, 가운데 정렬, \n 줄바꿈, 긴 문자열 영역 안 줄바꿈 |
| 푸터 | 위 여백 12, 버튼 간격 8, 두 버튼 같은 너비 |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 바디 스크롤 가능, is-scrollable | 바디 | overscroll-behavior auto |
| 바디 스크롤 가능, is-scrollable | 바디 스크롤바 트랙 | gray 10 |
| 닫힘 중, is-closing | 딤 | pointer-events none |

## 동작과 접근성
- 닫힘: 딤 클릭, Esc 키, 닫기 버튼에서 onClose 실행
- 얼럿 안에서 누른 채 딤에서 뗀 경우와 얼럿 안 클릭은 닫히지 않음
- Esc 키: 한글 조합 중 입력은 제외
- 확인 버튼: onConfirm 실행
- 얼럿: role="dialog", aria-modal="true", aria-labelledby는 제목 id, aria-describedby는 내용 id, id는 useId로 생성
- 포커스: 열릴 때 확인 버튼으로 이동, Tab과 Shift+Tab은 얼럿 안에서 순환, 닫히면 열기 전 포커스 요소로 복귀
- 바디 스크롤: ResizeObserver로 바디 scrollHeight가 clientHeight보다 크면 is-scrollable 클래스와 tabindex="0" 추가
- 스크롤 연결: 바디가 스크롤 가능하면 바디 스크롤 끝에서 딤으로 연결, 딤은 튕김과 뒤 화면 연결 없음, 스크롤할 내용이 없는 바디는 튕김 없음
- 뒤 화면: 열린 동안 스크롤 고정, 닫으면 기존 위치 복원
- 닫힘 중: 딤에 inert와 pointer-events none 적용, 클릭과 포커스 차단
- 열림 애니메이션: 딤과 얼럿 투명도 0에서 1, 얼럿 크기 0.95에서 1, 0.2초 ease-out
- 닫힘 애니메이션: 열림의 반대, 0.2초 ease-in
- 동작 줄이기: 크기 변화 없이 투명도만 변경

## 스토리
- title "Components/Alert", layout centered
- BoxButton secondary "얼럿 열기" 클릭으로 열기, Controls의 open과 연동
- 공통 args: 제목 "위치 권한이 꺼져 있습니다.", 내용 "브라우저 설정에서 위치 권한을 허용하거나\n주소를 검색해 위치를 정해 주세요.", confirmLabel "주소 검색", onConfirm은 console.log('주소 검색')

| 스토리 | 내용 |
| --- | --- |
| Default | 공통 args |
| LongContent | 같은 안내 문장 20줄, 바디 스크롤 확인용 |
