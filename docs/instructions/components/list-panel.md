# ListPanel

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2GasSheetMin, V2GasEmpty, V2GasLoading, V2Ev, V2Pc
- 파일: src/components/list-panel/ListPanel.tsx, ListPanel.module.scss, ListPanel.stories.tsx, ListPanel.stories.module.scss
- 사용 컴포넌트: Tab, CircleButton, RemainingTime, UpdateInfo, FilterChip, StationItem, Skeleton, SvgIcon
- 훅: useSheetDrag, usePanelDrag, useScrollFit
- layer: components
- 데이터 요청과 필터 결과 계산: 사용하는 화면에서 작성
- 지도: Map 컴포넌트 사용

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| title | ReactNode | 필수 | PageTitle |
| target | 'gas', 'ev' | 필수 | 선택한 탭, gas 주유소, ev 충전소 |
| onTargetChange | (target: 'gas' \| 'ev') => void | 필수 | 다른 탭 선택 시 실행 |
| fetchedAt | Date | 없음 | 데이터를 받아온 시각, UpdateInfo에 전달, 값이 없으면 시각 출력 없음 |
| filters | FilterChipItem[] | 필수 | 필터 목록 |
| selectedFilters | string[] | 필수 | 선택한 필터 value 목록 |
| onFilterChange | (value: string[]) => void | 필수 | 필터 클릭 시 바뀐 value 목록으로 실행 |
| stations | Station[] | 필수 | 주유소, 충전소 목록 |
| selectedId | string | 없음 | 선택한 카드 id |
| onSelect | (id: string) => void | 필수 | 카드 클릭 시 실행 |
| loading | boolean | false | 스켈레톤 노출 |
| empty | ReactNode | 필수 | stations가 0개일 때 표시할 Empty |
| onRefresh | () => void | 필수 | 새로고침 클릭 시 실행 |
| refreshLockedUntil | number | 없음 | 새로고침 제한 종료 시각 ms, 값이 있으면 새로고침 버튼 비활성화와 남은 시간 표시 |
| onLocate | () => void | 필수 | 현재 위치로 이동 클릭 시 실행 |
| onHeightChange | (height: number, isDragging: boolean) => void | 없음 | 시트 높이 px, 처음 표시와 높이 변경 시 실행, 손잡이가 화면에 출력되지 않으면 실행 안 함 |
| onClosedChange | (isClosed: boolean) => void | 없음 | PC 패널의 닫힘 상태가 바뀔 때 실행, 닫힘이면 true |
| ref | Ref<ListPanelHandle> | 없음 | 지도 위에 겹쳐 표시하는 버튼 요소 조회, 선택한 탭으로 포커스 이동 |

- ListPanelHandle: ListPanel.tsx에서 export
- ListPanelHandle getCovers(): div.location과 button.toggle 요소 반환
- ListPanelHandle focusTab(): Tab ref의 focus()로 선택한 탭에 포커스 이동
- ref: React 19 prop으로 전달, useImperativeHandle로 연결
- Station: id와 StationItem의 name, distance, address, value, href
- FilterChipItem, StationItem 항목 타입: 각 컴포넌트 파일에서 export한 타입 사용

target별 문구
| 대상 | gas | ev |
| --- | --- | --- |
| section aria-label | 주유소 목록 | 충전소 목록 |
| 탭 글자 | 주유소 | 전기 |
| 새로고침 aria-label | 가격 새로고침 | 충전소 새로고침 |
| 제한 중 새로고침 aria-label | 가격 새로고침, {분}분 후 가능 | 충전소 새로고침, {분}분 후 가능 |
| 필터 aria-label | 브랜드 필터 | 충전기 타입 |

## 구조
```
div.listpanel
├ div.title
├ section.sheet id aria-label
│ ├ div.location
│ │ └ CircleButton, 현재 위치로 이동
│ ├ button.handle, 모바일 배치 전용
│ └ Tab.tab, action은 새로고침 CircleButton.refresh, 제한 중이면 안에 RemainingTime 출력
│   └ 패널 .tabpanel
│     ├ UpdateInfo
│     ├ div.filter
│     │ └ FilterChip.chips
│     └ div.scroll
│       └ Skeleton.skeleton
│         └ ol.stations role="list"
│           └ li, stations 수만큼 반복
│             └ StationItem
└ button.toggle, PC 배치 전용
  └ SvgIcon.toggle-icon chevron-left-line
```
- Tab: aria-label "찾을 곳"
- 새로고침: CircleButton bordered refresh, icon refresh-line, refreshLockedUntil이 있으면 disabled와 children RemainingTime 전달
- RemainingTime: until은 refreshLockedUntil, onMinutesChange로 받은 분을 aria-label에 사용
- 현재 위치로 이동: CircleButton, icon my-location-line, aria-label "현재 위치로 이동", 로딩, 빈 화면, 최소 높이, PC 닫힘에서도 출력, 항상 클릭 가능
- Skeleton fallback: ol.stations 안에 StationItem loading 3장
- stations 0개: ol 대신 div.empty 안에 empty 출력
- FilterChip과 .scroll: key={target}, 탭 변경 시 스크롤 위치 초기화
- 최상위 인라인 style: 높이 변경 후 --listpanel-height에 px 값 출력, 끄는 중 --listpanel-offset-x에 px 값 출력
- 상태 클래스: 최상위 is-closed, 끄는 중이면 최상위 is-dragging, 여닫기 버튼 마우스 hover이면 최상위 is-toggle-hover, 여닫기 버튼 누르는 중이면 최상위 is-toggle-active, .sheet is-dragging, .scroll is-min, 내용이 스크롤 영역 안에 모두 들어가면 .scroll is-fit, loading이 true가 된 시점부터 Skeleton의 onEnd까지 .scroll is-loading
- id: useId로 생성

## 사용하는 화면의 구조
```
main
├ ListPanel
└ div.map-area
  └ 지도
```
- ListPanel을 div.map-area보다 먼저 작성, main 바로 아래에 배치
- main: position relative, 세로 배치, min-height를 화면 높이로 지정
- div.map-area: position relative, 세로 배치, 남은 높이 채움
- 지도: div.map-area 안에 배치, 남은 높이 채움, isolation isolate
- div.map-area와 지도에 높이값 지정 없음

## 스타일
모바일 배치, 767 이하
| 대상 | 값 |
| --- | --- |
| 좌우 여백 | --listpanel-padding-x, 화면 좌우 여백, 767 이하 16, 768 이상 32 |
| 최상위 | 일반 배치, position 지정 없음 |
| 타이틀 | 최소 높이 164, 세로 배치, 세로 가운데, 좌우 여백, 배경 gray 20 |
| 시트 | position absolute, 왼쪽 0, 오른쪽 0, 아래 0, z-index panel 5, 세로 배치, 높이 --listpanel-height 기본 50%, 배경 white, 모서리 0 |
| 높이 전환 | 0.3초 ease-out, 동작 줄이기 미설정이고 끌기 중이 아닐 때만 적용 |
| 현재 위치로 이동 | position absolute, 시트 위 10, 오른쪽은 화면 좌우 여백 |
| 손잡이 | 너비 100%, 높이 26, 줄어들지 않음 |
| 손잡이 막대 | ::before, 36×4, 가운데, 배경 --listpanel-handle-color 기본 gray 20, 모서리 radius full, 배경색 전환 0.2초, 접근성 대비 3:1 미달 허용 |
| 탭 영역 | 세로 배치, 간격 12, 좌우 여백, 남은 높이 채움, 최소 높이 0 |
| 패널 | 세로 배치, 간격 12, 남은 높이 채움, 최소 높이 0 |
| 필터 | 좌우 margin은 좌우 여백 * -1, 줄어들지 않음 |
| 스크롤 영역 | 세로 배치, 남은 높이 채움, 최소 높이 0, 세로 스크롤 --listpanel-scroll-overflow 기본 auto, 아래 여백 16, 스크롤바 숨김, overscroll-behavior none |
| 스켈레톤 | 세로 배치, flex 1 0 auto |
| 목록 | 세로 배치, 카드 간격 8 |
| 빈 화면 | 세로 배치, 세로 가운데, 남은 높이 채움 |
| 여닫기 버튼 | 출력 숨김 |
| 포커스 링 | 손잡이 2px blue 70, 간격 -6px로 안쪽 표시 |

PC 배치, 768 이상
| 대상 | 값 |
| --- | --- |
| 최상위 | position absolute, 위 0, 아래 0, z-index panel 5, 너비 420, 세로 배치, 오른쪽 테두리 1px --listpanel-toggle-border-color 기본 gray 30, left --listpanel-offset-x 기본 0, visibility --listpanel-visibility 기본 visible |
| 시트 | 일반 배치, 남은 높이 채움, 최소 높이 0, --listpanel-height 적용 없음 |
| 현재 위치로 이동 | position fixed, 화면 오른쪽 20, 아래 28, 패널 여닫기와 관계없이 고정, visibility visible |
| 손잡이 | 출력 숨김 |
| 탭 영역 | 위 여백 26, 손잡이 높이와 같은 값 |
| 여닫기 버튼 | position absolute, 왼쪽 100%, 패널 오른쪽 테두리를 덮어 버튼 구간의 구분선 없음, 위 50%, 세로 가운데, visibility visible, 24×56, 배경 white, 테두리 1px --listpanel-toggle-border-color 기본 gray 30, 왼쪽 테두리 0, 모서리 0 8 8 0, touch-action pan-y pinch-zoom |
| 여닫기 아이콘 | 크기 16, gray 80, 왼쪽 방향, 회전 --listpanel-toggle-rotate 기본 0도 |
| 포커스 링 | 여닫기 버튼 2px blue 70, 간격 -3px로 안쪽 표시 |
- 최상위 너비: v.$near-width list-panel과 src/constants/list-panel.ts의 LIST_PANEL_WIDTH

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 내용이 영역 안에 모두 들어감, is-fit | 스크롤 영역 | 세로 스크롤 hidden, touch-action pinch-zoom |
| 로딩부터 스켈레톤 종료까지, is-loading | 스크롤 영역 | 세로 스크롤 hidden, touch-action pinch-zoom |
| 새로고침 비활성, disabled | 새로고침 버튼 | 테두리 transparent, 남은 시간 원을 테두리 위치에 표시, pointer-events none, 버튼 위의 입력을 부모 요소가 받음 |
| 손잡이 hover, 손잡이 active | 손잡이 막대 | gray 40 |
| 끌기 중, is-dragging | 손잡이 막대 | gray 40, 탭과 필터를 잡고 끌 때 포함 |
| PC 닫힘, is-closed | 최상위 | left -420, visibility hidden |
| PC 닫힘, is-closed | 여닫기 버튼 | visibility visible, 왼쪽 값 변경 없음, 최상위와 함께 이동해 화면 왼쪽 끝에 표시 |
| PC 닫힘, is-closed | 여닫기 아이콘 | 180도 회전 |
| PC 끌기 중, is-dragging | 최상위 | visibility visible, 전환 없음 |
| 여닫기 버튼 마우스 hover, is-toggle-hover | 최상위 오른쪽 테두리, 여닫기 버튼 테두리 | gray 40 |
| 여닫기 버튼 누르는 중, is-toggle-active | 최상위 오른쪽 테두리, 여닫기 버튼 테두리 | gray 50 |
- 닫힘: 모바일 배치에는 적용 없음
- 여닫기 전환: 최상위 left와 visibility, 여닫기 아이콘 transform, v.$near-duration list-panel 0.3초 ease-out, 동작 줄이기 미설정일 때만 적용
- 닫을 때는 이동이 끝난 뒤 숨김, 열 때는 이동 시작과 함께 표시

touch-action
| 대상 | 적용 배치 | 값 |
| --- | --- | --- |
| 시트 | 모바일, PC | pinch-zoom |
| FilterChip | 모바일, PC | pan-x pinch-zoom |
| 스크롤 영역 | 모바일, PC | pan-y pinch-zoom |
| 스크롤 영역, 최소 높이, is-min | 모바일 | pinch-zoom |
| 스크롤 영역, 내용이 영역 안에 모두 들어감, is-fit | 모바일, PC | pinch-zoom |
| 스크롤 영역, 로딩부터 스켈레톤 종료까지, is-loading | 모바일, PC | pinch-zoom |
- is-min: 화면 너비가 바뀌어도 유지되는 상태, PC 배치에서는 목록의 터치 스크롤을 막지 않음

## 시트 높이 변경
- 대상: 손잡이가 표시되는 모바일 배치, PC 배치에서는 높이 변경과 끌기 없음

높이
| 이름 | 값 |
| --- | --- |
| 처음 | main 높이의 50% |
| 최소 | 시트 위쪽부터 스크롤 영역 위쪽까지 + 17px, 17은 카드 높이 114의 15% |
| 최대 | main 높이 - 타이틀 높이 - 76px, 76은 현재 위치로 이동 버튼 위 간격 18 + 버튼 48 + 버튼 아래 간격 10, 주소 버튼이 카카오 로고와 저작권 표시를 가리지 않는 값 |
- 최대가 최소보다 작으면 최대는 최소와 같은 값
- 최소와 최대 사이는 놓은 위치에 고정
- 최소, 최대 측정: 끌기 시작, 손잡이 클릭, main과 타이틀 크기 변경 시
- main과 타이틀 크기 변경: 현재 높이가 범위 밖일 때만 범위 안 값으로 변경
- 탭, 새로고침, 필터, 카드 선택, 목록 개수 변경: 높이 유지
- 끌기와 손잡이 클릭: 목록 상태와 관계없이 높이 변경

끌기
| 시작 위치 | 세로 | 가로 |
| --- | --- | --- |
| 손잡이, 탭, 새로고침, 기준 정보 | 시트 높이 변경 | 동작 없음 |
| 필터 | 시트 높이 변경 | 칩만 스크롤 |
| 목록, 스크롤 가능 | 목록만 스크롤 | 동작 없음 |
| 목록, 최소이거나 스크롤 막힘 | 시트 높이 변경 | 동작 없음 |
| 현재 위치로 이동 | 시트 높이 변경 없음 | 동작 없음 |
- 새로고침: 비활성 상태에서도 시트 높이 변경, WebKit은 disabled 버튼 위의 pointerdown을 전달하지 않아 pointer-events none으로 부모 요소가 입력을 받음
- 목록 스크롤 막힘: .scroll is-fit 또는 is-loading
- 5px 이상 움직인 시점의 방향으로 구분, 손을 뗄 때까지 방향 유지
- 시트 높이 변경 끌기: 끄는 중에 목록이 스크롤 가능해져도 손을 뗄 때까지 유지
- 목록 스크롤 끌기: 끄는 중에 목록 스크롤이 막히면 종료
- 터치, 펜, 마우스 지원, 기본 포인터 하나만 처리
- 목록만 스크롤: 터치와 펜은 브라우저 기본 스크롤, 마우스는 끈 거리만큼 스크롤
- 끌기 후 클릭: 끌기로 판정된 시점부터 적용, 끌기가 끝난 방식과 관계없이 1회 무시, 다음 pointerdown이나 keydown에서 해제, 마우스는 가로로 끈 경우 포함
- 마우스를 누르는 동안 글자 선택과 링크 끌기 방지

## PC 여닫기 끌기
- 대상: PC 배치의 여닫기 버튼, 버튼을 잡고 끌 때만 적용
- 열림에서 왼쪽으로 끌면 접힘, 닫힘에서 오른쪽으로 끌면 펼쳐짐
- 끄는 중: 패널과 여닫기 버튼이 포인터를 따라 이동, 이동 범위는 패널 너비만큼 왼쪽부터 0까지
- 놓을 때: 끌기 시작 위치에서 패널 너비의 1/10 이상 이동했으면 반대 상태로 변경, 미만이면 원래 상태로 복귀
- 놓은 뒤 이동: 여닫기 전환 0.3초 ease-out 사용, 동작 줄이기 설정 시 전환 없음
- 클릭, Enter, Space: 열림과 닫힘 전환
- onClosedChange: 클릭과 끌기 모두 changeClosed에서 닫힘 상태 저장과 함께 실행, 끄는 중과 원래 상태로 복귀할 때는 실행 안 함

## 동작과 접근성
- 손잡이, 여닫기 버튼: button type="button", aria-label "목록 패널", aria-expanded, aria-controls는 시트 id
- 손잡이 aria-expanded: 최소보다 높으면 true
- 여닫기 버튼 aria-expanded: 열림이면 true, 기본 열림
- 새로고침 버튼 비활성: refreshLockedUntil이 없다가 전달될 때 새로고침 버튼에 포커스가 있었으면 선택한 탭으로 스크롤 없이 포커스 이동, 포커스가 다른 곳에 있으면 이동 없음
- 새로고침 버튼 포커스 확인: Chromium은 disabled를 반영할 때 포커스를 해제하므로 반영 전에 실행되는 ref 정리 함수에서 확인
- 새로고침 aria-label의 남은 시간: 분이 바뀔 때만 변경, 1초 갱신에서 ListPanel을 다시 렌더링하지 않음, aria-live 없음
- 손잡이 클릭, Enter, Space: 최소이면 처음 높이로, 최소보다 높으면 최소로 변경
- 최소로 변경 시: 목록 스크롤 위치 0
- 최소에서 목록 안 요소에 키보드 포커스: 처음 높이로 변경, 브라우저 기본 포커스 스크롤 다음 프레임에 포커스된 요소가 있는 카드의 위쪽을 스크롤 영역 위쪽에 애니메이션 없이 맞춤, 카드 밖 요소이면 이동 없음
- 스크롤 영역의 scrollHeight가 clientHeight보다 크지 않으면 is-fit, 처음 표시와 스크롤 영역, Skeleton 내용 요소의 크기 변경과 교체 시 다시 측정
- 로딩 중 스크롤 잠금: loading이 true가 된 시점부터 Skeleton의 onEnd까지 목록 스크롤만 막음, 처음부터 loading false이면 잠금 없음
- 탭 변경 시 스크롤 잠금: 선택한 탭의 loading 값으로 다시 지정
- 목록 밖에서 selectedId 변경: 해당 카드가 보이도록 목록만 스크롤, 전부 보이면 이동 없음, 최소 높이에서는 실행 안 함
- 목록의 카드를 직접 눌러 선택: 스크롤 없음
- PC 닫힘: 타이틀과 목록은 Tab 키 이동과 낭독 제외
- 동작 줄이기: 높이 전환, 카드 위치 이동, 패널 이동, 여닫기 아이콘 회전 애니메이션 없음

## 미정
- 높이가 낮은 화면에서 시트가 타이틀을 덮는 동작

## 스토리
- title "Components/ListPanel", layout centered
- 래퍼: 너비 calc(100vw - 2rem), 높이 calc(100dvh - 2rem), position relative, 세로 배치, overflow hidden
- 래퍼 안: ListPanel, 지도 자리 표시용 빈 영역, 배경 gray 10
- 탭, 필터, 카드 선택과 Controls 연동, 필터는 선택 표시만 변경
- 화면 너비: Storybook viewport, 모바일 390×844, 태블릿 768×1024, PC 1440×900

| 스토리 | 내용 |
| --- | --- |
| Default | 너비 390, 주유소 7개 |
| Ev | 너비 390, 충전소 7개, 필터는 충전 타입 |
| Loading | 너비 390, loading true |
| NoResult | 너비 390, stations 0개, Empty icon location-radius, 제목 "현재 3km 안에\n현대오일뱅크 주유소가 없습니다.", 강조 "3km" |
| RefreshDisabled | 너비 390, 주유소 7개, 새로고침 비활성, 스토리를 표시하는 시점부터 8분 남은 상태 |
| Tablet | 너비 768, 주유소 7개 |
| Pc | 너비 1440, 주유소 7개 |
