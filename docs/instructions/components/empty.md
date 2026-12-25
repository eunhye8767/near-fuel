[공통]
- 시안: docs/design/near-fuel-design.zip
- 규칙: .claude/rules/, README "11. 코딩 컨벤션", button.md [공통 기준], [변수 이름]
- 기본 상태는 시안 값 그대로, 아래에 따로 적은 값은 이 문서 기준 적용
- 색: 시안 색상 코드는 색 토큰으로 변환, #1D232B gray 90, #5A6B87 gray 70, #6A7690 gray 60, #EDEEF3 gray 10, #1A73E8 blue 70
- 변수: --{컴포넌트 소문자}-*, 버튼과 같은 $base map 구조
- 그림자: 효과용 box-shadow 금지, 테두리 대체용 inset만 허용
- 글자 줄바꿈: 문구의 \n은 줄바꿈, white-space: pre-line, word-break: keep-all
- 바깥 여백: 화면 좌우, 위아래 여백은 화면 작업 때 사용하는 곳에서 지정
- README에 소스가 실린 파일을 수정하면 README 소스도 같은 내용으로 변경
- README: 폴더 구조에 새 컴포넌트 폴더 반영, 11.1 변수 표와 11.3 layer 표 갱신
- 임시 스토리: 이번에 만드는 컴포넌트의 src/stories/placeholder 스토리와 components.ts 항목 삭제, 대상 RadiusSelect, Empty, Error, PageTitle, UpdateInfo
- README 11.1 변수 표: RadiusSelect radiusselect 행은 Select select로 변경, Error 행이 있으면 삭제
- 최소 지원 브라우저 대조: 새로 쓰거나 바꾼 CSS 속성, HTML 속성, JS API 전체를 package.json browserslist 기준으로 대조, 근거는 MDN 호환성 표 또는 caniuse 링크

[2. Empty]
위치: src/components/empty/Empty.tsx, Empty.module.scss, Empty.stories.tsx
layer: @layer components

props
| prop | 내용 |
| type | 'empty' 기본, 'error' |
| icon | motion 폴더 SvgIcon 이름, 선택, 제목 위에 표시 |
| title | 제목 문구, \n 줄바꿈 |
| highlight | 제목 안 강조 문자열, 선택, 첫 번째 일치 1회 blue 70 표시 |
| message | 안내 문구, 선택, \n 줄바꿈 |
| keyword | 검색어, 선택, 제목 첫 줄에 '검색어' 형태로 blue 70 표시 후 줄바꿈 |
| button | { label: string, icon?: string, motion?: boolean, onClick: () => void }, 선택, motion은 SvgIcon motion prop 기준 |
| align | 'center' 기본, 'top' |

- 기존 Error 역할을 type="error"로 대체, 화면은 empty와 같음
- 최상위: type empty는 role="status", error는 role="alert"
- align center: 세로 가운데, 위아래 여백 16
- 부모 영역 채우기는 화면 작업 때 사용하는 곳에서 지정
- align top: data-align="top", 위쪽 여백 120, 위에서부터 배치
- 버튼: Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 아이콘 크기 22 고정, 아이콘은 button.icon, 스토리 값 search-status

시안 값, V2GasEmpty, V2GasNoLocation, V2SrchEmpty
| 대상 | 값 |
| 배치 | flex column, 가로 가운데, 글자 가운데 정렬, 간격 8 |
| 제목 | p, 18 bold, 줄 높이 1.5, gray 90 |
| 검색어 | 제목 안 span, blue 70 |
| 안내 문구 | p, 16 regular, 줄 높이 1.5, gray 70 |
| 버튼 | 안내 문구 아래 간격 8에 위쪽 여백 8 추가 |

스토리
- title "Components/Empty"
- 목록 빈 화면: icon location-radius, highlight "3km", title "현재 3km 안에\n현대오일뱅크 주유소가 없습니다."
- 위치 권한 없음: title "현재 위치를 확인할 수 없습니다.", message "위치 권한을 허용하거나\n주소를 검색해 주세요.", button 주소 검색, icon search-status, motion true
- 검색 결과 없음: align top, keyword ○○○, title "검색 결과가 없습니다.", message "동, 도로명, 건물명을\n다시 확인해 주세요."
- 오류: type error, 문구 미정, 확정 전 title "정보를 불러오지 못했습니다." 사용, map-route 아이콘 표시 확인용

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 배치 | flex 1, flex column, 가로 가운데, 세로 가운데, 글자 가운데 정렬, 간격 8, 여백 16px 0, V2GasNoLocation만 min-height 0 | mx.flex(flex, column, center, center), fn.rem(8), 여백 fn.rem(16) 0 fn.rem(16), text-align center, 시안 flex 1은 사용하는 곳에서 지정 |
| 위에서부터 배치 | V2SrchEmpty 여백 120px 20px 0, 세로 정렬 없음 | data-align="top", 위쪽 fn.rem(120), 아래쪽 0, justify-content flex-start, 좌우 여백은 사용하는 곳에서 지정 |
| 줄바꿈 | br | mx.text-break의 white-space pre-line과 overflow-wrap anywhere, word-break keep-all |
| 제목 | p, 18px 700, line-height 1.5, #1D232B, letter-spacing 없음 | typo.body('l', 'bold'), color.$gray '90', letter-spacing -0.04em |
| 검색어 | 제목 안 span, '○○○', #1A73E8, 뒤에 br | span, 작은따옴표로 감싼 keyword, color.$blue '70', 뒤에 br |
| 목록 빈 화면 아이콘 | V2GasEmpty, V2EvEmpty 제목 p 안 svg 80, display block, 아래 여백 8, stroke #1D232B, stroke-width 1, 핀 0.8s ease-in-out alternate 반복 translateY 0에서 -2px, aria-hidden | SvgIcon location-radius motion, noShrink, fn.rem(80), 제목 글자색 color.$gray '90', stroke-width 1, 핀 0.8s ease-in-out alternate 반복 translateY 0에서 -2px, aria-hidden, 제목 앞 별도 요소, 제목과 간격은 공통 간격 fn.rem(8) |
| 강조 표시 | V2GasEmpty, V2EvEmpty 제목 안 span "3km", #1A73E8 | 제목 안 첫 번째 일치 1회 span, 검색어와 같은 .keyword color.$blue '70', 굵기와 크기는 제목 상속 18 700 |
| 오류 아이콘 | 시안 없음 | 사용자 지정 값, type error에서 icon prop과 관계없이 SvgIcon map-route motion, noShrink, fn.rem(44), color.$gray '90', aria-hidden, 제목과 간격 fn.rem(12) |
| 안내 문구 | p, 16px 400, line-height 1.5, #5A6B87, letter-spacing 없음 | typo.body('m'), color.$gray '70', letter-spacing -0.04em |
| 버튼 | 위쪽 여백 8, 높이 48, 여백 0 12px, flex, 세로 가운데, 간격 6, 테두리 1px #CED3DE, 모서리 8, 배경 #FFFFFF, 글자 #1D232B 16px 600, 아이콘 22 stroke currentColor | 시안 모서리 8, 적용 Button default 값, 좌우 여백 Button fn.rem(12) 시안 값 같음, Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 위쪽 여백 fn.rem(8), 높이 48, 여백 0 12, 간격 6, 테두리 gray 30, 모서리 v.$radius 's' 6, 배경 white, 글자 gray 90 16 600, 아이콘 크기 fn.rem(22) 고정, 아이콘은 button.icon, 스토리 값 search-status, 아이콘 색 currentColor |
| 주소 검색 버튼 아이콘 | V2GasNoLocation, V2GasNoLocPopup 22, stroke currentColor, stroke-width 1.5, 가로선 2개 0.8s ease-in-out alternate 반복 translateX 0에서 -2px, 아래 선 animation-delay -1.2s | SvgIcon search-status motion, noShrink, fn.rem(22), currentColor 글자색 gray 90, 간격 6, stroke-width 1.5, 가로선 2개 0.8s ease-in-out alternate 반복 translateX 0에서 -2px, 아래 선 animation-delay -1.2s |
| 최상위 role | 없음 | type empty는 status, error는 alert |

CSS 변수 목록
| 구분 | 변수 |
| 배치 | --empty-padding-top, --empty-padding-bottom, --empty-gap, data-align="top"에서 --empty-padding-top, --empty-padding-bottom 값 변경 |
| 아이콘 | --empty-icon-size, --empty-icon-gap 기본 var(--empty-gap), data-type="error"에서 두 변수 값 변경 |
| 색 | --empty-title-color, --empty-keyword-color, --empty-text-color |
| 버튼 | --empty-button-margin, --empty-button-icon-size |
| SvgIcon | .icon에서 --svg-icon-size에 --empty-icon-size 지정 |
| Button 클래스 커스텀 | .button에서 --button-icon-size에 --empty-button-icon-size 지정 |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 제목 gray 90, 배경 white | 15.82 | 4.5 | 통과 |
| 검색어 blue 70, 배경 white | 4.51 | 4.5, 18px 700은 큰 글자 기준 미만 | 통과 |
| 강조 blue 70, 배경 white | 4.51 | 4.5, 18px 700은 큰 글자 기준 미만 | 통과 |
| 안내 문구 gray 70, 배경 white | 5.4 | 4.5 | 통과 |
| 버튼 글자 gray 90, 배경 white | 15.82 | 4.5 | 통과 |
| 버튼 아이콘 gray 90, 배경 white | 15.82 | 3 | 통과 |
| 버튼 테두리 gray 30, 배경 white | 1.5 | 3 | WCAG 1.4.11 대상 아님, 버튼 글자로 식별 |

최소 지원 브라우저
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| CSS 변수 선언 | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Firefox 31 2014.07 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| var() | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Firefox 31 2014.07 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rem | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 3.6 2010.01 출시, Safari 5 2010.06 출시, iOS Safari 4 2010.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| display: flex | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-flow | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 28 2014.03 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| align-items | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| justify-content | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| gap, flex 레이아웃 | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Firefox 63 2018.10 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap |
| height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| min-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3 2008.06 출시, Safari 1.3 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height |
| padding | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding |
| margin | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin |
| background-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| border | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border |
| border-radius | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| transition | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition |
| text-align | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align |
| word-break: keep-all | Chrome 44 2015.07 출시, Edge 12 2015.07 출시, Firefox 15 2012.08 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break |
| white-space: pre-line | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3.5 2009.06 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space |
| overflow-wrap: anywhere | Chrome 80 2020.02 출시, Edge 80 2020.02 출시, Firefox 65 2019.01 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 13.0 2020.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap |
| cursor | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1.2 2004.02 출시, iOS Safari 13.4 2020.03 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor |
| color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color |
| font-family | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family |
| font-size | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size |
| font-weight | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight |
| line-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height |
| letter-spacing | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing |
| outline | Chrome 94 2021.09 출시, Edge 94 2021.09 출시, Firefox 88 2021.04 출시, Safari 16.4 2023.03 출시, iOS Safari 16.4 2023.03 출시, 삼성 인터넷 17.0 2022.05 출시 | 지원, 판정 기준은 포커스 링이 border-radius 모서리를 따르는 outline 지원 버전, 삼성 인터넷은 BCD 엔진 버전 기준 Chrome 94 이상 Blink 첫 버전 17.0 Blink 96, https://github.com/mdn/browser-compat-data/blob/main/css/properties/outline.json, https://github.com/mdn/browser-compat-data/blob/main/browsers/samsunginternet_android.json | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline |
| outline-offset | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset |
| currentColor | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value |
| :focus-visible | Chrome 86 2020.10 출시, Edge 86 2020.10 출시, Firefox 85 2021.01 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible |
| :hover | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 2 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover |
| :not() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not |
| :disabled | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:disabled |
| 속성 선택자 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors |
| @layer | Chrome 99 2022.03 출시, Edge 99 2022.03 출시, Firefox 97 2022.02 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 18.0 2022.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| @media | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media |
| prefers-reduced-motion | Chrome 74 2019.04 출시, Edge 79 2020.01 출시, Firefox 63 2018.10 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 11.0 2019.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| any-hover | Chrome 41 2015.03 출시, Edge 16 2017.10 출시, Firefox 64 2018.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover |
| any-pointer | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Firefox 64 2018.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer |
| button type | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button |
| p | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/p |
| br | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/br |
| span | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/span |
| div | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/div |
| class | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| data-* | Chrome 7 2010.10 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/data-* |
| SVG svg viewBox | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/svg |
| SVG path | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/path |
| SVG circle | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/circle |
| SVG fill | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 3 2008.06 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill |
| SVG stroke | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke |
| SVG stroke-width | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-width |
| SVG stroke-linecap | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap |
| SVG stroke-linejoin | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin |
| SVG 안 @keyframes | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes |
| SVG 안 animation | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation |
| SVG 안 transform | Chrome 36 2014.07 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform |
| SVG 안 prefers-reduced-motion | Chrome 74 2019.04 출시, Edge 79 2020.01 출시, Firefox 63 2018.10 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 11.0 2019.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| SVG 안 stroke-dasharray | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dasharray |
| SVG 안 stroke-dashoffset | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dashoffset |
| SVG 안 pathLength | Chrome 50 2016.04 출시, Edge 79 2020.01 출시, Firefox 6 2011.08 출시, Safari 14 2020.09 출시, iOS Safari 14 2020.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/pathLength |
| SVG style | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/style |
| SVG g | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/g |
| SVG 안 translateX() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3.5 2009.06 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/translateX |
| SVG 안 translateY() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3.5 2009.06 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/translateY |
| SVG 안 animation-delay | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-delay |
| calc() | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| Object.freeze() | Chrome 6 2010.09 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze |
| Array.prototype.filter() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter |
| Array.prototype.join() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/join |
| String.prototype.indexOf() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf |
| String.prototype.slice() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/slice |
| 템플릿 리터럴 | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Firefox 34 2014.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals |
| click 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/click_event |
| role, aria-hidden | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 2 2006.10 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 4 2016.03 출시 | caniuse 기준 대상 버전 모두 부분 지원 | https://caniuse.com/wai-aria |

추가한 파일
| 파일 | 내용 |
| empty.md | 지시문, 결과 |
| Empty.tsx, Empty.module.scss | 빈 화면, 오류 안내 컴포넌트, 스타일 |
| Empty.stories.tsx | 목록 빈 화면, 위치 권한 없음, 검색 결과 없음, 오류 예시 |
| motion/location-radius.svg, search-status.svg, map-route.svg | 목록 빈 화면, 주소 검색 버튼, 오류 아이콘, 지시문 코드 그대로, search-status.svg는 이후 지시로 .search-status-line-late animation-delay만 -1.2s로 변경, map-route.svg는 이후 지시로 마스크와 id 없이 S자 경로를 선으로 표시하는 코드로 교체 |

수정한 파일
| 파일 | 내용 |
| components.ts | 임시 스토리의 Empty, Error 항목 삭제 |
| 임시 스토리 Empty.stories.tsx, Error.stories.tsx | 삭제 |
| button.md | [시안 값] 권한 없음 주소 검색 행을 Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 아이콘 search-status 22, 시안 값 아이콘 22 글자색으로 수정, [컴포넌트 구분] Button 사용 버튼에서 권한 없음 주소 검색 삭제, [컴포넌트별 기준], [결과] 컴포넌트별 시안 값과 토큰, 명도 대비, 아이콘 목록의 권한 없음 주소 검색 행을 Button 미사용, Empty 안 별도 버튼, Button.module.scss 클래스 사용, 아이콘 크기 22 기준으로 수정, [스토리]의 권한 없음 주소 검색 예시 항목 삭제, 수정한 파일 Button.stories.module.scss 행에서 권한 없음 주소 검색 아이콘 색 삭제 |
| Button.stories.tsx | PermissionSearch 스토리 삭제 |
| Button.stories.module.scss | PermissionSearch 전용 .permission-search 클래스와 미사용 sass:map, color 불러오기 삭제 |
| README.md | 폴더 구조에 empty/, motion 아이콘 3개, 기존 icon/ 폴더와 motion/refresh-line.svg 추가, 11.1 변수 표 Error error 행 삭제, 11.3 layer 표 components에 Empty 추가 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Playwright 1.32.3의 Chromium 112, WebKit 16.4 |
| pnpm build, pnpm lint:css, tsc | 통과 |
| pnpm lint | 통과, eslint.config.mjs 제외 목록에 storybook-static 추가 후 오류와 경고 0건 |
| W3C CSS 검사 | 로컬 css-validator, Storybook 빌드 CSS 20개와 Next 빌드 CSS 1개, motion svg 안 CSS 재실행, Empty CSS는 CSS Level 3 + SVG와 CSS Level 3 프로필 모두 오류 0건 |
| W3C CSS 검사 motion svg 안 CSS | location-radius.svg와 search-status.svg는 두 프로필 모두 오류 0건, 경고 1건 Redefinition of animation, 원인은 animation 선언 뒤 동작 줄이기 @media 안 animation none 재선언 |
| W3C CSS 검사 map-route.svg 안 CSS | CSS Level 3 + SVG 프로필 오류 0건, 경고 2건 Redefinition of animation과 Redefinition of stroke-dashoffset, 원인은 동작 줄이기 @media 안 animation none과 stroke-dashoffset 0 재선언 |
| W3C CSS 검사 map-route.svg 안 CSS | CSS Level 3 프로필 오류 6건, stroke-dasharray 1건과 stroke-dashoffset 5건 doesn't exist, 원인은 stroke-dasharray와 stroke-dashoffset이 CSS Level 3 프로필 속성 목록에 없음, 경고 4건 No declarations in the rule 3건과 Redefinition of animation 1건, No declarations in the rule 원인은 stroke-dashoffset만 있는 @keyframes 구간이 프로필에서 빈 규칙으로 처리 |
| W3C HTML 검사 | 로컬 vnu, 임시 페이지 Empty 5개 중 오류 2개 렌더 시 오류 0건, 경고 0건 |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 79개 위반 0건, Empty 4개 스토리 너비 360, 1280 모두 0건 |
| README 소스 | 소스 블록 19개 일치, Empty 작업으로 바뀐 소스 블록 대상 파일 없음 |
| 시안 값 같음 | 배치, 간격 8, 여백 16 0, 글자 가운데 정렬, 위에서부터 배치 위쪽 여백 120, 제목 18 700 1.5 gray 90, 검색어 blue 70과 뒤 줄바꿈, 안내 문구 16 400 1.5 gray 70, 버튼 위쪽 여백 8, 높이 48, 좌우 여백 12, 간격 6, 테두리 gray 30, 배경 white, 글자 gray 90 16 600, 목록 빈 화면 아이콘 location-radius 80 gray 90 굵기 1과 제목 간격 8, 핀 0.8s 위아래 이동, 강조 표시 "3km" blue 70, 주소 검색 버튼 아이콘 search-status 22 글자색 gray 90 굵기 1.5, 가로선 0.8s 좌우 이동과 아래 선 animation-delay -1.2s 시점 |
| 시안 값 다름 | 버튼 모서리, 시안 8, 적용 Button default 6, 기존 컴포넌트 값 사용 |
| 시안 값 다름 | flex 1, 시안 flex 1, 부모 영역 채우기 기준에 따라 사용하는 곳에서 지정 |
| 시안 없음 | 오류 아이콘, 사용자 지정 값 map-route 44 gray 90, 제목과 간격 12 |
| 시안 값 다름 | letter-spacing, 시안 지정 없음, 적용 typo 기본값 -0.04em |
| 시안 값 다름 | min-height, V2GasNoLocation만 min-height 0, 지시문에 없어 미적용 |
| 시안 값 다름 | 검색 결과 없음 좌우 여백, 시안 20, 바깥 여백 기준에 따라 사용하는 곳에서 지정 |
| role | type empty는 role="status", error는 role="alert", 스토리 3개 status, 1개 alert, Chromium 112와 WebKit 16.4 같음 |
| Button 표시 | Button.module.scss 클래스 값 그대로 높이 48, 좌우 여백 12, 테두리 1px gray 30, 모서리 6, 글자 gray 90 16 600, 아이콘 글자색, Empty 추가 지정은 위쪽 여백 8과 아이콘 22 |
| 주소 검색 버튼 적용 방식 | Button iconLeft는 파일명만 받고 SvgIcon에 motion을 넘기지 않아 motion 아이콘 전달 불가, Button 컴포넌트 변경 금지 기준으로 Empty 안에 button type="button" 별도 작성, 클래스는 Button.module.scss의 button, icon, text를 그대로 사용해 Button default와 같은 값 유지, 아이콘 크기만 Empty .button에서 --button-icon-size에 --empty-button-icon-size 22 지정 |
| 목록 빈 화면 | Chromium 112 Storybook과 임시 페이지, WebKit 16.4 임시 페이지 모두 아이콘 80, gray 90, aria-hidden, 제목과 간격 8, 핀만 0.8s alternate 반복 위아래 이동 범위 6.67, 바닥 원 이동 0, 3km만 blue 70 18 700 |
| 위치 권한 없음 | 같은 환경 모두 버튼 아이콘 22, 아이콘과 글자 간격 6, 아이콘 색 글자색 gray 90, 가로선 2개 0.8s alternate 반복 좌우 이동 범위 1.83, 선 영역 viewBox 0 0 24 24 안으로 잘림 없음 |
| 위치 권한 없음 아래 선 시점 | 아래 선 animation-delay -1.2s, 한 번 왕복 1.6초 기준 같은 시점의 아래 선 위치는 위 선의 0.4초 전 위치와 같아 아래 선이 같은 위치에 0.4초 늦게 도달, 시작 후 100ms에 위 선 0.057px, 아래 선 0.38px 이동, Chromium 112 Storybook과 임시 페이지, WebKit 16.4 임시 페이지 같음 |
| 오류 | 같은 환경 모두 아이콘 44, gray 90, aria-hidden, 제목과 간격 12, svg 안 id와 mask 0개, 경로 선 gray 90 굵기 33.391 stroke-linecap round, stroke-linejoin round, 경로는 핀 아래 322.783 217.043에서 시작해 367.3 417.4에서 끝남, stroke-dashoffset 0초 1, 0.36초 0.871, 0.72초 0.5, 1.08초 0.129, 1.44초 0으로 그린 뒤 2.4초까지 0 유지, 2.4초에 1로 반복 |
| 오류 프레임 비교 | 경로 선을 숨긴 화면과 1.44초 화면의 차이를 경로 영역으로 비교, 0초와 2.4초 화면은 경로 선을 숨긴 화면과 같아 경로 시작 점과 끝 점 표시 없음, 0초부터 1.44초까지 남은 경로 영역 감소 후 2.4초까지 0, 임시 페이지 Chromium 112와 WebKit 16.4는 경로 외 영역 변화 0화소, Chromium 112 Storybook은 0.36초 화면만 경로 영역과 거리 1화소인 화소 1개가 rgb 227 227 228로 다르고 나머지 시점 0화소 |
| 동작 줄이기 | 같은 환경 모두 세 아이콘 animation-name none, 핀과 가로선 이동 0, map-route stroke-dashoffset 0으로 경로 전체 표시, 1.44초 프레임과 같은 화면 |
| 검색 결과 없음 | Chromium 112 Storybook 변경 전 빌드와 화면, DOM 같음, WebKit 16.4는 Storybook 11.1.0 iframe이 hidePopover 미지원 오류로 표시되지 않아 비교 없음 |
| flex 1 삭제 | Chromium 112 Storybook 삭제 전 빌드와 비교, 4개 스토리 최상위와 자식 요소 위치, 크기 같음, 위치 권한 없음 버튼만 좌우 여백 20에서 12로 너비 125.91에서 109.91, 목록 빈 화면과 검색 결과 없음 화면 같음, 오류 화면은 map-route 아이콘만 다름 |
| 스타일 값 | center 여백 16과 16, top 여백 120과 0, justify-content flex-start, 제목 18 700 27, 2줄 표시, 안내 문구 16 400 24 gray 70, 검색어 '○○○' blue 70 뒤 br, 버튼 높이 48, 좌우 여백 12, 위쪽 여백 8, 안내 문구와 간격 16, 모서리 6, 아이콘 22 gray 90 |
| 줄바꿈 | 문구 \n 줄바꿈, white-space pre-line, word-break keep-all |
| 콘솔 오류 | 0건 |
| WebKit 16.4 | Next 임시 페이지에서 role, 스타일, 줄바꿈 확인, Chromium 112와 같음, 임시 페이지는 확인 후 삭제 |
| Firefox 111 | 실행 환경 없음, 미확인 |
| 기존 컴포넌트 | Button.module.scss 좌우 여백 fn.rem(12)로 변경, Button.stories.tsx PermissionSearch 스토리 삭제, Button.stories.module.scss .permission-search 클래스 삭제, SvgIcon 변경 없이 motion prop 사용, search-line.svg 사용처 없음 |

사용자 확인 항목
| 항목 | 기기 |
| Empty status, alert 화면 낭독기 읽기 | iOS VoiceOver |
