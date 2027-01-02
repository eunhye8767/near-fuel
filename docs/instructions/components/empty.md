# Empty

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasEmpty, V2EvEmpty, V2GasNoLocation, V2SrchEmpty, 오류 화면은 시안 없음
- 파일: src/components/empty/Empty.tsx, Empty.module.scss, Empty.stories.tsx
- 버튼: 버튼 컴포넌트 미사용, src/styles/components/_button.scss default mixin만 사용
- layer: components

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| type | 'empty', 'error' | 'empty' | empty 결과 없음, error 오류 |
| icon | string | 없음 | motion 폴더 파일명, 제목 위 표시, type error에서 무시 |
| title | string | 필수 | 제목, \n 줄바꿈 |
| highlight | string | 없음 | 제목 안 첫 번째 일치 1회 강조 |
| message | string | 없음 | 안내 문구, \n 줄바꿈 |
| keyword | string | 없음 | 검색어, 제목 첫 줄에 작은따옴표로 감싸 출력 후 줄바꿈 |
| button | EmptyButton | 없음 | 안내 문구 아래 버튼 |

EmptyButton
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| label | string | 필수 | 버튼 글자 |
| icon | string | 없음 | 파일명, 글자 앞 표시 |
| motion | boolean | 없음 | motion 폴더 사용 |
| onClick | MouseEventHandler<HTMLButtonElement> | 필수 | 클릭 시 실행 |

## 구조
```
div.empty role="status"
├ SvgIcon.icon
├ p.title
│ ├ span.keyword, 검색어
│ ├ br
│ └ 제목, 강조 문자열은 span.keyword
├ p.message
└ button.button type="button"
  ├ SvgIcon.button-icon
  └ span.button-text
```
- role: type empty는 status, error는 alert
- type error: data-type="error" 출력, icon 대신 motion 폴더 map-route 출력
- 아이콘: SvgIcon motion, noShrink, aria-hidden="true"
- 값이 없는 prop의 요소는 출력 없음

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 배치 | 세로 배치, 가로 세로 가운데, 간격 8, 위아래 여백 16, 글자 가운데 정렬, \n 줄바꿈, 긴 문자열 영역 안 줄바꿈 |
| 아이콘 | 크기 80, 아래 여백 0, 색 body 기본값 gray 90 |
| 제목 | 글자 body l 18 700, 줄 높이 1.5, 글자색 body 기본값 gray 90 |
| 검색어, 강조 | blue 70 |
| 안내 문구 | 글자 body m 16 400, 줄 높이 1.5, gray 70 |
| 버튼 | 높이 48, 최대 너비 100%, 좌우 여백 12, 위 여백 8, 간격 6, 테두리 1px gray 30, 모서리 radius s 6, 배경 white, 가로 세로 가운데, 테두리 색 0.2초 전환 |
| 버튼 아이콘 | 크기 22, 색 body 기본값 gray 90 |
| 버튼 글자 | 글자 body m 16 500, 줄 높이 1.5, 글자색 body 기본값 gray 90, 1줄 말줄임, 최소 너비 0 |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| type error, data-type="error" | 아이콘 | 크기 44, 아래 여백 4 |
| 버튼 hover | 버튼 | 테두리 gray 40 |
| 버튼 active | 버튼 | 테두리 gray 50 |

## 동작과 접근성
- 알림: type empty는 role="status", error는 role="alert"
- 아이콘: aria-hidden="true"로 낭독 제외
- 버튼: 클릭 시 button.onClick 실행
- 버튼 포커스: 포커스 링 2px blue 70, 간격 2px
- 버튼 hover: hover 가능한 정밀 포인터 기기에서만 적용
- 아이콘 애니메이션: motion 폴더 SVG 파일 안 CSS로 실행

| 아이콘 | 애니메이션 |
| --- | --- |
| location-radius | 핀 translateY 0에서 -2px, 0.8초 ease-in-out, alternate 무한 반복 |
| search-status | 가로선 2개 translateX 0에서 -2px, 0.8초 ease-in-out, alternate 무한 반복, 아래 선 animation-delay -1.2초 |
| map-route | 경로 선 stroke-dashoffset 1에서 0, 2.4초 ease-in-out 무한 반복, 0%에서 60%까지 그리고 100%까지 유지 |

- 동작 줄이기: 세 아이콘 animation none, map-route는 경로 선 전체 표시

## 스토리
- title "Components/Empty", layout centered
- 공통 args: type empty, title "현재 3km 안에\n현대오일뱅크 주유소가 없습니다."
- Controls: type inline-radio

| 스토리 | 내용 |
| --- | --- |
| Default | 목록 빈 화면, icon location-radius, highlight "3km" |
| NoLocation | 위치 권한 없음, title "현재 위치를 확인할 수 없습니다.", message "위치 권한을 허용하거나\n주소를 검색해 주세요.", button label "주소 검색", icon search-status, motion true |
| NoResult | 검색 결과 없음, keyword "○○○", title "검색 결과가 없습니다.", message "동, 도로명, 건물명을\n다시 확인해 주세요." |
| ApiError | 오류, type error, title "정보를 불러오지 못했습니다." |
