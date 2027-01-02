# 버튼

## 기준
- 공통 기준: .claude/rules/component.md
- 파일: src/components/button/ButtonBase.tsx, 컴포넌트별 .tsx, .module.scss, .stories.tsx
- 공통 스타일: src/styles/components/_button.scss
- layer: ui

| 컴포넌트 | 사용 버튼 | 시안 |
| --- | --- | --- |
| BoxButton | 얼럿 닫기, 얼럿 주소 검색 | V2GasNoLocPopup |
| TextButton | 현재 위치로 찾기 | V2SrchScreen |
| CapsuleButton | 현재 주소, 이 위치에서 다시 찾기 | V2GasBrand, V2SrchMoved |
| CircleButton | 가격 새로고침, 현재 위치로 이동 | V2GasBrand |
| TileButton | 길찾기 | V2GasBrand |
| MoreButton | 검색 결과 더보기 | V2SrchMore |

## props
ButtonBase, 6종 공통
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| as | 'button', 'a' | 'button' | 출력 태그 |
| href | string | 없음 | 링크 주소 |
| target | HTMLAttributeAnchorTarget | 없음 | 링크 대상 |
| disabled | boolean | 없음 | 비활성 |
| aria-disabled | boolean, 'true', 'false' | 없음 | disabled와 같은 처리 |
| onClick | MouseEventHandler | 없음 | 클릭 시 실행 |
| aria-label | string | 없음 | 접근 가능한 이름 |
| className | string | 없음 | 최상위 추가 클래스 |
| ref | `RefCallback<HTMLElement>` | 없음 | button과 a 공통 함수 ref |
| data-* | string | 없음 | CSS 속성 셀렉터용 |
- 표에 없는 속성은 출력 태그에 그대로 전달

컴포넌트별
| 컴포넌트 | 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- | --- |
| BoxButton | variant | 'primary', 'secondary' | 'primary' | primary 파랑, secondary 회색 |
| BoxButton | size | 'm', 's' | 'm' | m 높이 48, s 높이 40 |
| BoxButton | children | ReactNode | 필수 | 글자 |
| TextButton | children | ReactNode | 필수 | 글자 |
| CapsuleButton | variant | 'address', 'refresh' | 'address' | address 현재 주소, refresh 이 위치에서 다시 찾기 |
| CapsuleButton | children | string | 필수 | 글자 |
| CircleButton | aria-label | string | 필수 | 글자 없는 버튼 이름 |
| CircleButton | icon | string | 필수 | icon 폴더 파일명 |
| CircleButton | bordered | boolean | false | 테두리 표시 |
| CircleButton | refresh | boolean | false | 클릭 시 아이콘 1회 회전 |
| CircleButton | children | ReactNode | 없음 | 아이콘 대신 표시할 내용, 값이 없으면 아이콘 출력 |
| TileButton | children | ReactNode | 필수 | 글자 |
| MoreButton | aria-expanded | boolean | 없음 | 펼침 상태, 다음 결과를 추가하는 더보기는 미전달 |
| MoreButton | aria-controls | string | 없음 | 펼침 영역 id |
| MoreButton | children | ReactNode | 필수 | 글자 |

## 구조
ButtonBase 출력
| 조건 | 출력 |
| --- | --- |
| as button | `<button type="button">`, 비활성이면 disabled 속성 |
| as a, href 있음, 비활성 아님 | `<a>`에 href, target, onClick, target이 _blank이면 rel="noopener noreferrer" |
| as a, href 없음 또는 비활성 | `<a role="link" aria-disabled="true">`, href, target, onClick 출력 없음 |
- 비활성 판단: disabled true, aria-disabled true 또는 'true'
- 새 창 안내: as a, href 있음, target _blank, 비활성 아님일 때 "새 창 열림" 출력, aria-label이 있으면 aria-label 끝에 추가, 없으면 글자 뒤에 .sr-only span 출력

컴포넌트별 요소 순서
| 컴포넌트 | 요소 순서 |
| --- | --- |
| BoxButton | span.text |
| TextButton | SvgIcon.icon my-location-line, span.text |
| CapsuleButton | SvgIcon.icon 왼쪽 아이콘, span.text, address는 SvgIcon.icon chevron-down-line 추가 |
| CircleButton | SvgIcon.icon icon, children이 있으면 children |
| TileButton | SvgIcon.icon send-line, span.text |
| MoreButton | span.text |
- 아이콘: SvgIcon, aria-hidden="true", noShrink
- CapsuleButton 왼쪽 아이콘: address는 map-pin-line, refresh는 refresh-line
- 옵션 data 속성: BoxButton secondary는 data-variant="secondary", s는 data-size="s", CapsuleButton refresh는 data-variant="refresh", CircleButton bordered는 data-bordered

## 스타일
공통 default mixin, `button.default($direction: row, $icon: true, $text: true)`
| 항목 | 값 |
| --- | --- |
| 배치 | flex, $direction 방향, 가로 세로 가운데 |
| 포커스 링 | 2px blue 70, 간격 2px |
| 아이콘 크기 | $icon이 true이면 --svgicon-size에 --button-icon-size 지정 |
| a 출력 | :any-link에 touch-action manipulation, user-select none |
| .icon | $icon이 true이면 색 --button-icon-color, color 0.2초 전환 |
| .text | $text가 true이면 1줄 말줄임, 최소 너비 0, Pretendard, 크기 --button-font-size, 500, 줄 높이 1.5, 자간 -0.04em, 색 --button-text-color, color 0.2초 전환 |
| 비활성 | disabled, aria-disabled true에서 배경 --button-disabled-bg-color, 값이 없으면 gray 10 |
| 비활성 .icon | gray 40 |
| 비활성 .text | --button-disabled-text-color, 값이 없으면 gray 40 |
| aria-disabled true | pointer-events none |

컴포넌트별 기본 값
| 컴포넌트 | 값 | 전환 0.2초 |
| --- | --- | --- |
| BoxButton | 높이 48, 최대 너비 100%, 좌우 여백 12, 테두리 1px blue 70, 모서리 radius m 8, 배경 white, 글자 body m 16 blue 70 | 배경, 테두리 |
| TextButton | 너비 내용 맞춤, 최대 너비 100%, 최소 높이 40, 간격 6, 배경 없음, 글자 body m 16, 아이콘 20, 글자와 아이콘 blue 70 | 없음 |
| CapsuleButton | 높이 40, 너비 내용 맞춤, 최대 너비 100%, 줄어들지 않음, 간격 6, 여백 왼쪽 12 오른쪽 12, 테두리 1px gray 30, 모서리 radius full, 배경 white, 글자 body m 16, 아이콘 18, 글자와 아이콘 gray 90 | 배경, 테두리 |
| CircleButton | 너비와 높이 48, 줄어들지 않음, 테두리 1px transparent, 모서리 radius full, 배경 white, 아이콘 24 gray 90 | 배경, 테두리 |
| TileButton | 너비와 높이 72, 세로 배치, 줄어들지 않음, 간격 4, 모서리 radius l 12, 배경 gray 10, 글자 body m 16, 글자 최대 너비 100%, 아이콘 24, 글자와 아이콘 gray 80 | 배경 |
| MoreButton | 너비 100%, 높이 48, 좌우 여백 12, 테두리 1px gray 30, 모서리 radius m 8, 배경 white, 글자 body m 16 gray 90 | 배경, 테두리, transform |

옵션별 값
| 컴포넌트 | 옵션 | 값 |
| --- | --- | --- |
| BoxButton | variant secondary | 테두리 gray 30, 글자 gray 90 |
| BoxButton | size s | 높이 40 |
| CapsuleButton | variant refresh | 오른쪽 여백 14, 글자와 아이콘 blue 70 |
| CircleButton | bordered | 테두리 gray 30, 아이콘 gray 80 |

상태별 값
| 컴포넌트 | 옵션 | hover | active | 비활성 |
| --- | --- | --- | --- | --- |
| BoxButton | primary | 글자와 테두리 blue 80, 배경 blue 70 투명도 6% | 글자와 테두리 blue 90, 배경 blue 70 투명도 10% | 테두리 #d9e4f7, 배경 #e4eaf5, 글자 #aab9d4 |
| BoxButton | secondary | 테두리 gray 40, 배경 gray 90 투명도 6% | 테두리 gray 50, 배경 gray 90 투명도 10% | 테두리 gray 20, 배경 gray 10, 글자 gray 40 |
| TextButton | 없음 | 글자와 아이콘 blue 80 | 글자와 아이콘 blue 90 | 배경 없음, 글자와 아이콘 gray 40 |
| CapsuleButton | address | 테두리 gray 40, 배경 white에 gray 90 6% 혼합 | 테두리 gray 50, 배경 white에 gray 90 10% 혼합 | 테두리 gray 20, 배경 gray 10, 글자와 아이콘 gray 40 |
| CapsuleButton | refresh | 글자와 아이콘 blue 80, 테두리 gray 40, 배경 white에 blue 70 6% 혼합 | 글자와 아이콘 blue 90, 테두리 gray 50, 배경 white에 blue 70 10% 혼합 | 테두리 gray 20, 배경 gray 10, 글자와 아이콘 gray 40 |
| CircleButton | 테두리 없음 | 아이콘 gray 100, 배경 white에 gray 90 6% 혼합 | 아이콘 gray 100, 배경 white에 gray 90 10% 혼합 | 배경 gray 10, 아이콘 gray 40 |
| CircleButton | bordered | 아이콘 gray 90, 테두리 gray 40, 배경 white에 gray 90 6% 혼합 | 아이콘 gray 100, 테두리 gray 50, 배경 white에 gray 90 10% 혼합 | 테두리 gray 20, 배경 gray 10, 아이콘 gray 40 |
| TileButton | 없음 | 글자와 아이콘 gray 90, 배경 gray 10 투명도 50% | 글자와 아이콘 gray 100, 배경 gray 10에 gray 90 6% 혼합 | 글자와 아이콘 gray 40 |
| MoreButton | 없음 | 테두리 gray 40, 배경 gray 90 투명도 6% | 테두리 gray 50, 배경 gray 90 투명도 10%, 크기 0.98 | 테두리 gray 20, 배경 gray 10, 글자 gray 40 |

## 동작과 접근성
- 비활성 버튼: button disabled 속성 출력, 클릭과 hover, active 반응 없음
- 비활성 링크: role="link", aria-disabled="true", href 없음, pointer-events none
- CircleButton: 글자 없는 버튼으로 aria-label 필수, children의 글자는 aria-label에 포함
- CapsuleButton address: 전달한 aria-label 출력, 전달한 값이 없으면 "현재 기준 위치 {children}, 위치 검색" 출력
- 아이콘 회전: CapsuleButton refresh와 CircleButton refresh가 true일 때 클릭 시 왼쪽 아이콘만 0도에서 360도까지 1회 회전, 0.8초, cubic-bezier(0.22, 1, 0.36, 1)
- 회전 중 다시 클릭: 아이콘 key 변경으로 처음부터 다시 회전
- 회전과 함께 onClick 실행
- CircleButton children 표시: 아이콘 회전 상태 초기화, 아이콘을 다시 표시할 때 회전 없음
- MoreButton: aria-expanded로 펼침 상태 전달, aria-controls로 펼침 영역 연결
- 동작 줄이기: 아이콘 회전과 MoreButton 누름 크기 변화 없음

## 스토리
- title "Components/{컴포넌트 이름}", layout centered
- Controls: as button, a와 target _self, _blank inline-radio, href text
- Ellipsis: 너비 160 래퍼 안에 출력
- Hover, Active, FocusVisible: pseudo-states 파라미터로 상태 표시

| 컴포넌트 | 기본 args | 스토리 |
| --- | --- | --- |
| BoxButton | variant primary, size m, disabled false, as button, children "주소 검색" | Default, Ellipsis "도로명 주소로 주변 주유소 위치 검색", Hover, Active, FocusVisible |
| TextButton | disabled false, as button, children "현재 위치로 찾기" | Default, Ellipsis "현재 위치로 주변 주유소 다시 찾기", Hover, Active, FocusVisible |
| CapsuleButton | variant address, disabled false, as button, children "서울 구로구 ○○동" | Default, Ellipsis "서울특별시 구로구 디지털로 ○○길 ○○", Hover, Active, FocusVisible |
| CircleButton | disabled false, bordered false, refresh false, as button, icon my-location-line, aria-label "현재 위치로 이동", icon Controls는 icon 폴더 파일명 select | Default, Hover, Active, FocusVisible |
| TileButton | disabled false, as a, href "https://map.kakao.com/", target _blank, aria-label "○○주유소 길찾기", children "길찾기" | Default, Hover, Active, FocusVisible |
| MoreButton | disabled false, as button, aria-expanded false, children "더보기", 클릭 시 Controls의 aria-expanded 전환 | Default, Ellipsis "검색 결과 주소 목록 전체 더보기", Hover, Active, FocusVisible |
