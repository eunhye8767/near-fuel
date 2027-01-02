# Search

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2SrchScreen, V2SrchStation, V2SrchBuilding, V2SrchAddress, V2SrchMore, V2SrchEmpty, V2PcSearch, V2PcSearchResult
- 파일: src/components/search/Search.tsx, Search.module.scss, Search.stories.tsx
- 사용 컴포넌트: TextButton, MoreButton, Skeleton, Empty, SvgIcon
- 훅: useScrollLock, useEscapeKey, useFocusTrap, useScrollFit
- 아이콘: close-line, close-circle-fill, search-line
- layer: components
- 모든 화면 너비에서 같은 가운데 팝업 하나로 출력
- 열림과 닫힘, portal, 딤 클릭 닫기, inert, 애니메이션: Alert와 같은 방식
- 위치 검색 요청, 결과 정렬, 다음 페이지 계산: 사용하는 화면과 Route Handler에서 작성

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| open | boolean | 필수 | 팝업 열림 |
| onClose | () => void | 필수 | X 버튼, 딤 클릭, Esc 키에서 실행 |
| keyword | string | 없음 | 마지막으로 검색한 검색어, 없으면 검색 전 |
| results | SearchResult[] | 필수 | 검색 결과 |
| loading | boolean | false | 새 검색 중, 스켈레톤 노출 |
| hasMore | boolean | false | 더보기 버튼 노출 |
| loadingMore | boolean | false | 다음 결과 요청 중 |
| error | boolean | false | 검색 요청 실패 |
| onSearch | (keyword: string) => void | 필수 | 엔터 입력 시 앞뒤 공백을 뺀 검색어로 실행 |
| onMore | () => void | 필수 | 더보기 클릭 시 실행 |
| onLocate | () => void | 필수 | 현재 위치로 찾기 클릭 시 실행 |
| onSelect | (id: string) => void | 필수 | 결과 클릭 시 실행 |

SearchResult, Search.tsx에서 export
| 이름 | 값 | 내용 |
| --- | --- | --- |
| id | string | 필수 |
| type | 'address', 'place' | 필수, address는 주소, place는 장소 |
| name | string | 필수, 장소 이름이나 주소 |
| address | string | 선택, 도로명 주소 |
| jibun | string | 선택, 지번 주소 |
| distance | number | 선택, km 단위, 내 위치를 모르면 미전달 |

## 구조
```
div.dim
└ div.search role="dialog"
  ├ div.header
  │ ├ h2.title 주소 검색
  │ └ button.close
  │   └ SvgIcon.close-icon close-line
  ├ div.controls
  │ ├ form role="search"
  │ │ └ div.field
  │ │   ├ SvgIcon.search-icon search-line
  │ │   ├ label.sr-only 주소 검색
  │ │   ├ input.input
  │ │   └ button.clear
  │ │     └ SvgIcon.clear-icon close-circle-fill
  │ ├ p.message role="alert" 검색어를 입력해 주세요.
  │ └ TextButton 현재 위치로 찾기
  ├ p.sr-only role="status"
  └ div.scroll
    └ Skeleton.skeleton
      ├ div.group, 결과가 있는 묶음만 출력
      │ ├ h3.group-title 주소 또는 장소
      │ └ ul role="list" aria-labelledby는 h3 id
      │   └ li, 묶음의 결과 수만큼 반복
      │     └ button.result
      │       ├ span.info
      │       │ ├ span.name
      │       │ ├ span.address
      │       │ └ span.jibun
      │       │   ├ span.badge 지번
      │       │   └ span.text
      │       └ span.distance
      ├ div.more
      │ └ MoreButton 더보기
      └ div.empty
        └ Empty
```
- open이 true이면 body 바로 아래에 portal로 출력, 닫힘 애니메이션 종료 후 제거
- 서버 렌더링에서는 출력 없음
- div.scroll 안: 검색 전 빈 영역, 결과가 있으면 div.group과 div.more, 결과가 0개이면 검색 후나 error가 true일 때 div.empty
- div.group: type이 같은 결과의 묶음, 주소, 장소 순서로 출력, 묶음 안은 results에 전달된 순서, 한쪽 결과만 있으면 해당 묶음과 제목만 출력
- 값이 없는 address, jibun, distance: 요소 미출력
- div.more: hasMore가 true일 때만 출력
- p.message: 빈 검색어 안내를 표시할 때만 출력
- Skeleton fallback: ul 안에 li.placeholder 3개, 각 li 안에 span.info와 span.name, span.address, span.text에 전역 skeleton 클래스
- 상태 클래스: 닫힘 중이면 .dim과 .search is-closing, 내용이 스크롤 영역 안에 모두 들어가면 .scroll is-fit, loading이 true가 된 시점부터 Skeleton의 onEnd까지 .scroll is-loading
- id: useId로 생성

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 딤 | Alert의 딤과 같은 값, 화면 전체 고정, 배경 surface dim, z-index dialog 15, 세로 스크롤, overscroll-behavior none, 팝업 가로세로 가운데 |
| 팝업 | 너비 90vw 최대 480, 높이 90dvh 최대 640, --vh 대체 높이 함께 선언, 세로 배치, overflow hidden, 배경 white, 모서리 radius xl 16 |
| 헤더 | 여백 20, 가로 배치, 세로 가운데, 양 끝 정렬, 줄어들지 않음 |
| 타이틀 | body l 18 700, 글자색 body 기본값 gray 90 |
| 닫기 버튼 | 36×36, margin 8 * -1, 아이콘 가운데 |
| 닫기 아이콘 | close-line 20, 색 body 기본값 gray 90 |
| 입력 영역 | 세로 배치, 간격 4, 좌우 여백 20, 아래 여백 4, 아래 테두리 8 gray 10, 줄어들지 않음 |
| 입력칸 | 높이 48, 좌우 여백 10, 테두리 2px --search-field-border-color 기본 투명, 가로 배치, 세로 가운데, 간격 8, 배경 --search-field-bg-color 기본 surface input gray 10, 모서리 radius m 8 |
| 돋보기 | search-line 20, gray 70 |
| 입력 글자 | body m 16, 글자색 body 기본값 gray 90, 남은 너비 채움, 최소 너비 0, 입력칸 높이 채움, 배경과 테두리 없음, 기본 포커스 outline 없음 |
| 자리표시 글자 | gray 70 |
| 브라우저 기본 지우기 버튼 | ::-webkit-search-cancel-button 출력 숨김 |
| 지우기 버튼 | 32×32, 오른쪽 margin 6 * -1, 아이콘 가운데 |
| 지우기 아이콘 | close-circle-fill 20, 원 gray 60, X white |
| 빈 검색어 안내 | body s 14 400, 글자색 body 기본값 gray 90 |
| 스크롤 영역 | 세로 배치, 남은 높이 채움, 최소 높이 0, 세로 스크롤 --search-scroll-overflow 기본 auto, 스크롤바 숨김, overscroll-behavior none, touch-action --search-scroll-touch 기본 auto |
| 스켈레톤 | 세로 배치, flex 1 0 auto |
| 스켈레톤 줄 | 여백 14 20, 아래 테두리 1px gray 10 |
| 묶음 | 위쪽 여백 16, 앞에 다른 묶음이 있으면 위쪽 테두리 1px gray 30 |
| 묶음 제목 | 너비 글자 크기에 맞춤, 좌우 바깥 여백 20, 안쪽 여백 2 8, body s 14 700, 글자색 blue 80, 배경 blue 10, 모서리 radius xs 4 |
| 결과 줄 | 너비 100%, 여백 14 20, 가로 배치, 위쪽 정렬, 간격 12, 아래 테두리 --search-row-border 기본 1px gray 10, 배경 --search-bg-color 기본 white, 왼쪽 정렬 |
| 결과 정보 | 남은 너비 채움, 최소 너비 0, 세로 배치, 간격 2, 말줄임 없이 줄바꿈, mx.text-break |
| 이름 | body m 16 400, 글자색 body 기본값 gray 90, 형제 요소가 있을 때만 아래 여백 2 |
| 검색어 강조 | b 요소, 브라우저 기본 bolder로 700 |
| 도로명, 지번 | body s 14 400, gray 70 |
| 지번 줄 | 가로 배치, 글자 기준선 정렬, 간격 6 |
| 지번 표시 | body xs 12, gray 70, 여백 1 5, 테두리 1px gray 30, 모서리 radius xs 4, 줄어들지 않음 |
| 거리 | body s 14 400, gray 70, 줄어들지 않음, StationItem과 같은 소수점 한 자리 km |
| 더보기 | 여백 16 20 |
| 결과 없음, 검색 실패 | 세로 배치, 세로 가운데, 남은 높이 채움, 좌우 여백 20, Empty 가로 가운데 |
| 스켈레톤 막대 | 이름 16, 도로명 14, 지번 14 높이, 간격은 결과 정보와 같음, 모서리 radius s 6 |
| 포커스 링 | 닫기, 지우기 버튼 2px blue 70 간격 2px, 결과 줄 2px blue 70 간격 2px * -1로 안쪽 표시, :focus-visible에서만 표시 |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 내용이 영역 안에 모두 들어감, is-fit | 스크롤 영역 | 세로 스크롤 hidden, touch-action pinch-zoom |
| 로딩부터 스켈레톤 종료까지, is-loading | 스크롤 영역 | 세로 스크롤 hidden, touch-action pinch-zoom, 팝업을 다시 열면 loading 값으로 다시 지정 |
| 뒤에 다른 묶음이 있음 | 묶음의 마지막 결과 줄 | 아래 테두리 없음 |
| hover | 결과 줄 | 배경 gray 90 투명도 2%, StationItem 선택 버튼 hover와 같은 값 |
| active | 결과 줄 | 배경 gray 90 투명도 4%, StationItem 선택 버튼 active와 같은 값 |
| 입력칸 안에 포커스, :focus-within | 입력칸 | 배경 surface white, 테두리 색 blue 70, 크기와 글자 위치 변화 없음 |
| 닫힘 중, is-closing | 딤 | pointer-events none |
- hover: 마우스 사용 기기에서만 적용

## 동작과 접근성
검색
- 엔터 입력 시에만 onSearch 실행, 입력 중 자동 검색 없음
- form submit 이벤트로 처리, keydown으로 엔터 처리 없음
- 빈칸이나 공백만 있는 엔터 입력: onSearch 실행 안 함, "검색어를 입력해 주세요." 표시, 입력칸 포커스와 키보드, 이전 결과 유지
- input: type="search", enterKeyHint="search", autoComplete="off", maxLength 100, 자리표시 "동, 도로명, 건물명으로 검색"
- onSearch 실행 후 (hover: none) and (pointer: coarse) 기기: 입력칸 포커스 해제로 키보드 닫기
- maxLength 값: src/constants/search.ts의 MAX_QUERY_LENGTH, 위치 검색 서버 검사와 같은 값 사용
- 입력값을 고치거나 지워도 다음 검색 전까지 이전 결과 유지
- 새 검색 시작: 스크롤 위치 0

입력값
- 열릴 때 keyword가 있으면 입력칸에 표시, 없으면 빈 입력칸
- 지우기 버튼: 입력값이 있을 때만 출력, 클릭 시 입력값 삭제 후 입력칸으로 포커스 이동
- 빈 검색어 안내 제거: 입력값 변경, 지우기 버튼 클릭, 팝업 다시 열기

결과
- 이름에서 keyword와 같은 글자 모두 b로 강조, 대소문자 구분 없음, React 요소로 출력
- 결과 클릭: onSelect 실행 후 onClose 실행
- 현재 위치로 찾기 클릭: onLocate 실행 후 onClose 실행
- 결과 0개: Empty keyword 검색어, title "검색 결과가 없습니다.", message "동, 도로명, 건물명을\n다시 확인해 주세요."
- error가 true이고 결과 0개: Empty type error, title "검색 결과를 불러오지 못했습니다.", message "잠시 후 다시 검색해 주세요.", 결과 없음 화면 출력 없음

더보기
- loadingMore 중 클릭: onMore 실행 안 함, disabled 속성 미사용으로 포커스 유지
- 결과 추가 후 스크롤 위치 유지
- 더보기 요청 실패: error가 true여도 기존 결과와 더보기 버튼 유지
- 클릭 시점에 더보기 버튼에 포커스가 있었으면 새로 추가된 첫 결과로 포커스 이동, 이동 시 스크롤 없음
- 결과 추가 시점에 포커스가 더보기 버튼이나 body가 아니면 포커스 이동 없음

접근성
- 팝업: role="dialog", aria-modal="true", aria-labelledby는 타이틀 id
- 닫기 버튼 aria-label "닫기", 지우기 버튼 aria-label "검색어 지우기"
- 빈 검색어 안내: p.message role="alert", 표시 중에만 input에 aria-invalid="true"와 문구 id의 aria-describedby 출력
- 결과 묶음: 타이틀 h2 아래 h3 제목, ul의 aria-labelledby는 h3 id, 목록 이름 "주소"와 "장소"
- status: 검색 후 로딩이 끝나고 결과가 있으면 두 묶음을 합친 "검색 결과 {개수}개", 결과 0개는 Empty의 status, 검색 실패는 Empty의 alert 사용
- 포커스: 열릴 때 입력칸으로 이동, Tab과 Shift+Tab은 팝업 안에서 순환, 닫히면 열기 전 포커스 요소로 복귀
- 마우스나 터치로 누른 버튼: 포커스 링 없음
- Esc 키: 한글 조합 중 입력은 제외
- 팝업 안에서 누른 채 딤에서 뗀 경우와 팝업 안 클릭은 닫히지 않음
- 뒤 화면: 열린 동안 스크롤 고정, 닫으면 기존 위치 복원
- 닫힘 중: 딤에 inert와 pointer-events none 적용, 클릭과 포커스 차단
- 스크롤 영역의 scrollHeight가 clientHeight보다 크지 않으면 is-fit, 처음 표시와 스크롤 영역, Skeleton 내용 요소의 크기 변경과 교체 시 다시 측정
- 열림 애니메이션: 딤과 팝업 투명도 0에서 1, 팝업 크기 0.95에서 1, 0.2초 ease-out
- 닫힘 애니메이션: 열림의 반대, 0.2초 ease-in
- 동작 줄이기: 크기 변화 없이 투명도만 변경

## 스토리
- title "Components/Search", layout centered
- BoxButton secondary "검색 열기" 클릭으로 열기, Controls의 open과 연동
- 엔터 입력 시 loading true, 1초 뒤 결과 15개와 hasMore true
- 더보기 클릭 시 loadingMore true, 1초 뒤 15개 추가, 45개에서 hasMore false
- 결과 데이터: 검색어를 넣은 가상 장소 이름, 페이지별 지역 서울 구로구, 서울 금천구, 경기 광명시, 첫 페이지의 첫 결과만 이름만 있는 동 주소, 나머지는 모두 장소
- onLocate, onSelect: storybook/test fn
- 화면 너비: Storybook viewport, 모바일 390×844, PC 1440×900

| 스토리 | 내용 |
| --- | --- |
| Default | 너비 390, 검색 전, 엔터 입력 시 로딩 후 결과 표시 |
| Result | 검색어 "한빛", 주소 2개와 장소 2개, 두 묶음과 묶음 사이 테두리, 검색어 강조 |
| LongText | 검색어 "한빛", 장소 2개, 장소 묶음만 표시, 긴 이름과 주소, 띄어쓰기 없는 긴 영문 이름의 줄바꿈 |
| More | 검색어 "한빛", 주소 1개와 장소 14개, 더보기 클릭 시 장소 15개씩 추가, 45개에서 버튼 숨김 |
| Loading | 검색어 "한빛", loading true |
| NoResult | 검색어 "한빛한빛", 결과 0개 |
| Error | 검색어 "한빛", error true, 검색 실패 화면 |
| Pc | 너비 1440, 검색어 "한빛", 주소 1개와 장소 14개 |
