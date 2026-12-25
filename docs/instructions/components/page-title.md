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

[3. PageTitle]
위치: src/components/page-title/PageTitle.tsx, PageTitle.module.scss, PageTitle.stories.tsx
layer: @layer components

props
| prop | 내용 |
| area | 'my' 내 주변, 'this' 이 주변 |
| target | 'gas', 'ev' |
| radius | '1', '2', '3' |
| onRadiusChange | (radius: string) => void |

target 표시, PageTitle 안에만 선언
| target | 표시 |
| gas | 주유소 |
| ev | 충전소 |

구조
- 제목: div, 기존 제목 글자 크기, 자간, 색 유지, flex column, 래퍼 div 2개, 줄 사이 간격 0, br 없음, 높이 88
- 첫째 래퍼: area 표시 span과 Select, flex row, flex-wrap wrap, 세로 가운데, gap 0 12
- 첫째 래퍼 너비가 부족하면 Select 다음 줄 이동, Select 왼쪽 끝 정렬, 줄 사이 간격 0
- 둘째 래퍼: "가까운 {target 표시}는?", word-break keep-all, 너비가 부족하면 단어 단위 줄바꿈
- 44 상자: area 표시 span과 둘째 래퍼는 30 700, 줄 높이 1, 위아래 패딩 7, 높이 44, 둘째 래퍼 2줄은 줄 사이 간격 0, 패딩 7 유지
- 줄 높이 1: PageTitle 변수로 지정, typo.title('m') 공통 값 변경 없음
- 제목은 aria-hidden 미적용, area 표시 글자, Select, 둘째 래퍼 글자 순서대로 읽힘
- 컴포넌트에 h1 없음, 페이지 h1은 화면 작업 때 페이지 마크업에 추가
- Select: label 반경, options 1km, 2km, 3km, value radius
- Select 목록 위치: 개별 지정 없음, Select 기본 --select-list-offset 사용
- 안내 문구: 제목 아래 p, "*실제 현장 판매가와 다를 수 있습니다."

시안 값, V2GasBrand, V2Ev, V2SrchAfter
| 대상 | 값 |
| 제목 | typo.title('m') bold 30 |
| 안내 문구 | 14 regular, 줄 높이 1.4, gray 70, 화면 배경 gray 20 위 명도 대비 기준 |
| 제목과 안내 문구 간격 | 4, 시안 간격 8과 안내 문구 위쪽 -4를 합친 값 |

스토리
- title "Components/PageTitle"
- 주유소 내 주변, 충전소 내 주변, 주유소 이 주변, 반경 선택 시 Controls 연동

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 헤더 | header, flex column, 간격 8, 여백 32px 20px 20px, 내용 높이 Chromium 112 96.78 | header, mx.flex($direction: column), fn.rem(4), 여백은 사용하는 곳에서 지정, 내용 높이 Chromium 112 111.59, 제목 높이 88 기준 |
| 제목 | h1, Black Han Sans, 30px 700, line-height 1.22, letter-spacing -0.5px, 글자 #1D232B, 높이 Chromium 112 73.19 | div, mx.flex($direction: column), 줄 사이 간격 0, typo.title('m'), fonts.$family-aggro, 30 700, -0.017em, body 글자색 color.$text 'default' 상속, area 표시 span과 둘째 래퍼 line-height var(--pagetitle-title-line-height) 1, padding var(--pagetitle-title-padding-y) fn.rem(7) 0, 높이 44, 제목 높이 88 시안 값 다름, 사용자 지정 |
| 제목 문구 | "내 주변 [반경 선택]" 줄바꿈 "가까운 주유소는?", 공백 글자 폭 Chromium 112 8.5078125, br | 첫째 래퍼 div 안 span AREA_LABELS와 Select, mx.flex($align: center, $wrap: wrap), gap 0 var(--pagetitle-area-gap) fn.rem(12) 시안 값 다름, 사용자 지정, 둘째 래퍼 div "가까운 {TARGET_LABELS}는?", word-break keep-all, br 없음 |
| 반경 선택 | label 반경, 1km, 2km, 3km | Select, RADIUS_LABEL 반경, RADIUS_OPTIONS 1km, 2km, 3km, value radius |
| 반경 선택 목록 위치 | 열린 목록 위쪽 트리거 상자 아래 끝 기준 Chromium 112 -2.672, 제목 기준 36.59 | 개별 지정 없음, Select 기본 --select-list-offset fn.rem(-2.67), 트리거 상자 아래 끝 기준 -2.672로 시안과 같음, 제목 기준 41.33 |
| 안내 문구 | p, 위쪽 여백 -4px, 14px 400, line-height 1.4, #6A7690, letter-spacing 없음 | p, typo.style 14 regular, line-height 1.4, color.$gray '70', 화면 배경 gray 20 위 명도 대비 기준, letter-spacing -0.04em |
| 제목과 안내 문구 간격 | 간격 8과 위쪽 여백 -4 | fn.rem(4) |

CSS 변수 목록
| 구분 | 변수 |
| 배치 | --pagetitle-gap, --pagetitle-area-gap |
| 제목 글자 | --pagetitle-title-line-height, --pagetitle-title-padding-y |
| 안내 문구 | --pagetitle-text-color, --pagetitle-text-line-height |

래퍼 내용 너비, 임시 페이지 내 주변, 3km, 주유소 기준
| 대상 | Chromium 112 내용 너비 | WebKit 16.4 내용 너비 | 줄이 바뀌기 시작하는 제목 너비 |
| 첫째 래퍼 | 205.69, area 표시 95.77, 간격 12, Select 97.92 | 205.69 | 205.69 미만, Chromium 112와 WebKit 16.4 모두 제목 너비 205.75에서 한 줄, 205.5에서 Select 다음 줄 |
| 둘째 래퍼 | 225.91 | 225.9 | 225.91 미만, Chromium 112와 WebKit 16.4 모두 제목 너비 226에서 한 줄, 225.75에서 "가까운"과 "주유소는?" 2줄 |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 제목 글자 gray 90, 배경 white와 시안 화면 배경 gray 20 | 15.82, 13.36 | 3, 30px 700 큰 글자 | 통과 |
| 반경 선택 글자 blue 70, 배경 white와 시안 화면 배경 gray 20 | 4.51, 3.8 | 3, 30px 700 큰 글자 | 통과 |
| 안내 문구 gray 70, 배경 white | 5.4 | 4.5 | 통과 |
| 안내 문구 gray 70, 시안 화면 배경 gray 20 | 4.56 | 4.5 | 통과 |

최소 지원 브라우저
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| CSS 변수 선언 | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Firefox 31 2014.07 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| var() | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Firefox 31 2014.07 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rem | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 3.6 2010.01 출시, Safari 5 2010.06 출시, iOS Safari 4 2010.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| em | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| display: flex | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| display: inline-block | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-flow | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 28 2014.03 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| align-items | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| justify-content | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| flex-shrink | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink |
| flex-wrap | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 28 2014.03 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap |
| gap, flex 레이아웃 | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Firefox 63 2018.10 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap |
| row-gap, flex 레이아웃 | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Firefox 63 2018.10 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap |
| column-gap, flex 레이아웃 | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Firefox 63 2018.10 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap |
| word-break: keep-all | Chrome 44 2015.07 출시, Edge 12 2015.07 출시, Firefox 15 2012.08 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break |
| position | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position |
| top | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top |
| left | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left |
| z-index | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index |
| vertical-align | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align |
| calc() | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| visibility | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility |
| width | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width |
| height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| min-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3 2008.06 출시, Safari 1.3 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height |
| padding | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding |
| overflow | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow |
| background | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background |
| background-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| border | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border |
| border-top | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top |
| border-radius | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| clip-path | Chrome 55 2016.12 출시, Edge 79 2020.01 출시, Firefox 3.5 2009.06 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path |
| clip-path 기본 도형 | Chrome 23 2012.11 출시, Edge 79 2020.01 출시, Firefox 54 2017.06 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path |
| inset() | Chrome 37 2014.08 출시, Edge 79 2020.01 출시, Firefox 54 2017.06 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/inset |
| transform | Chrome 36 2014.07 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform |
| rotate() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3.5 2009.06 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/rotate |
| transition | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition |
| transition-property | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property |
| transition-duration | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Firefox 16 2012.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-duration |
| ::after | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after |
| content | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content |
| pointer-events | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events |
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
| 다음 형제 결합자 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator |
| @layer | Chrome 99 2022.03 출시, Edge 99 2022.03 출시, Firefox 97 2022.02 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 18.0 2022.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| @media | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media |
| prefers-reduced-motion | Chrome 74 2019.04 출시, Edge 79 2020.01 출시, Firefox 63 2018.10 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 11.0 2019.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| any-hover | Chrome 41 2015.03 출시, Edge 16 2017.10 출시, Firefox 64 2018.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover |
| any-pointer | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Firefox 64 2018.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer |
| button type | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button |
| header | Chrome 5 2010.05 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/header |
| p | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/p |
| span | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/span |
| div | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/div |
| ul | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/ul |
| li | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/li |
| id | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 32 2014.09 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/id |
| class | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| data-* | Chrome 7 2010.10 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/data-* |
| SVG svg viewBox | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/svg |
| SVG path | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/path |
| SVG fill | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 3 2008.06 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill |
| SVG stroke | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke |
| SVG stroke-width | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-width |
| SVG stroke-linecap | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap |
| SVG stroke-linejoin | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin |
| Object.freeze() | Chrome 6 2010.09 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze |
| String.prototype.startsWith() | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Firefox 17 2012.11 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith |
| String.prototype.toLowerCase() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase |
| Array.prototype.findIndex() | Chrome 45 2015.09 출시, Edge 12 2015.07 출시, Firefox 25 2013.10 출시, Safari 8 2014.10 출시, iOS Safari 8 2014.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex |
| Array.prototype.includes() | Chrome 47 2015.12 출시, Edge 14 2016.08 출시, Firefox 43 2015.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/includes |
| Array.prototype.map() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map |
| Array.prototype.filter() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter |
| Array.prototype.join() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/join |
| Math.max() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/max |
| Math.min() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/min |
| 템플릿 리터럴 | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Firefox 34 2014.12 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals |
| pointerdown 이벤트 | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Firefox 59 2018.03 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event |
| addEventListener() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener |
| removeEventListener() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener |
| Node.contains() | Chrome 16 2011.12 출시, Edge 12 2015.07 출시, Firefox 9 2011.12 출시, Safari 1.1 2003.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Node/contains |
| Event.target | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/target |
| Event.preventDefault() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/preventDefault |
| KeyboardEvent.key | Chrome 51 2016.05 출시, Edge 12 2015.07 출시, Firefox 23 2013.08 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/key |
| KeyboardEvent.altKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/altKey |
| KeyboardEvent.ctrlKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/ctrlKey |
| KeyboardEvent.metaKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/metaKey |
| keydown 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keydown_event |
| keyup 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keyup_event |
| mousedown 이벤트 | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/mousedown_event |
| click 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 6 2011.08 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/click_event |
| HTMLElement.focus() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| role, aria-haspopup, aria-expanded, aria-controls, aria-activedescendant, aria-selected, aria-label, aria-hidden | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 2 2006.10 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 4 2016.03 출시 | caniuse 기준 대상 버전 모두 부분 지원 | https://caniuse.com/wai-aria |

추가한 파일
| 파일 | 내용 |
| page-title.md | 지시문, 결과 |
| PageTitle.tsx, PageTitle.module.scss | 페이지 제목 컴포넌트, 스타일, 래퍼 2개와 44 상자 구조 |
| PageTitle.stories.tsx | 주유소 내 주변, 충전소 내 주변, 주유소 이 주변 예시 |

수정한 파일
| 파일 | 내용 |
| components.ts | 임시 스토리의 PageTitle 항목 삭제 |
| 임시 스토리 PageTitle.stories.tsx | 삭제 |
| README.md | 폴더 구조에 page-title/ 추가, 11.3 layer 표 components에 PageTitle 추가 |
| select.md | [결과] 목록 위치 행을 Select 기본 --select-list-offset fn.rem(-2.67) 기준으로 변경, PageTitle 보정 기록 삭제 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Playwright 1.32.3의 Chromium 112, WebKit 16.4 |
| pnpm build, pnpm lint:css, tsc | 통과 |
| pnpm lint | 통과, eslint.config.mjs 제외 목록에 storybook-static 추가 후 오류와 경고 0건 |
| W3C CSS 검사 | 로컬 css-validator, Storybook 빌드 CSS 20개와 Next 빌드 CSS 1개 재실행, PageTitle CSS는 CSS Level 3 + SVG와 CSS Level 3 프로필 모두 오류 0건 |
| W3C HTML 검사 | 로컬 vnu, 44 상자 구조 변경 후 임시 페이지 PageTitle 3개 오류 0건, 경고 0건, 제목 div 하위 래퍼 div 2개, 첫째 래퍼 하위 span과 Select, Select 트리거 button 하위 글자 span |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 79개 위반 0건, PageTitle 3개 스토리 너비 360, 1280 모두 0건 |
| README 소스 | 소스 블록 19개 일치, PageTitle 작업으로 바뀐 소스 블록 대상 파일 없음 |
| 시안 값 같음 | 헤더 flex column, 제목 30 700, 제목 문구, 반경 선택 항목, 안내 문구 14 400 1.4, 제목과 안내 문구 간격 4, 너비 390 "내 주변 [Select]" 다음 줄 "가까운 {target 표시}는?", 열린 목록 위쪽 트리거 상자 아래 끝 기준 Chromium 112 -2.672 |
| 시안 값 다름 | 제목 높이와 기준선, 시안 높이 Chromium 112 73.19, WebKit 16.4 72, 첫째 줄 기준선 Chromium 112 26.5, WebKit 16.4 27, 둘째 줄 기준선 63.09, 63, 적용 44 상자 구조 사용자 지정 높이 88, 기준선 28, 72, Chromium 112와 WebKit 16.4 같음 |
| 시안 값 다름 | area 표시와 Select 간격, 시안 공백 글자 폭 Chromium 112 8.5078125, 적용 사용자 지정 12 |
| 시안 값 다름 | 반경 선택 세로 위치, 시안 트리거 위쪽 제목 기준 Chromium 112 -4.73, WebKit 16.4 -4, 바깥 여백 -6, 적용 바깥 여백 없는 44 상자 위쪽 0 |
| 시안 값 다름 | 안내 문구 색, 시안 gray 60, 적용 gray 70, 화면 배경 gray 20 위 명도 대비 기준 |
| 시안 값 다름 | 제목 요소, 시안 h1, 적용 div, 컴포넌트에 h1 없음, 페이지 h1은 화면 작업 때 페이지 마크업에 추가 |
| 시안 값 다름 | 제목 글꼴, 시안 Black Han Sans, 지시 기준 typo.title('m') aggro |
| 시안 값 다름 | 제목 letter-spacing, 시안 -0.5px, typo.title -0.017em, 30px 기준 -0.51px |
| 시안 값 다름 | 안내 문구 letter-spacing, 시안 지정 없음, 적용 typo 기본값 -0.04em |
| 시안 값 다름 | 헤더 여백 32 20 20, 바깥 여백 기준에 따라 사용하는 곳에서 지정 |
| 반경 선택 세로 정렬 | Chromium 112와 WebKit 16.4 모두 첫째 래퍼 align-items center, "내 주변" span, 트리거, 둘째 래퍼 높이 각 44, 트리거 위쪽 제목 기준 0, "내 주변"과 "3km" 기준선 제목 기준 28로 같음, 글자 30 700 줄 높이 30 |
| 반경 선택 목록 위치 | Chromium 112 Storybook PageTitle 3개 스토리, Chromium 112와 WebKit 16.4 임시 페이지 모두 목록 위쪽 트리거 상자 아래 끝 기준 -2.672로 시안 Chromium 112 -2.672와 같음, 목록 왼쪽 트리거 글자 시작점과 같음, 제목 기준 41.33, 시안 WebKit 16.4는 목록 위쪽이 래퍼 줄 상자 기준이라 -4 |
| 줄바꿈 | Chromium 112와 WebKit 16.4 모두 첫째 래퍼 내용 너비 205.69보다 좁은 제목 너비 205.5에서 Select 다음 줄 이동, Select 왼쪽 끝 첫째 래퍼 왼쪽 끝과 같음, "내 주변" span 아래 끝과 Select 위쪽 간격 0, 둘째 래퍼 내용 너비 225.91보다 좁은 제목 너비 225.75에서 "가까운"과 "주유소는?" 단어 단위 2줄, 둘째 래퍼 높이 74, 줄 상자 30 2개 간격 0, 패딩 7 유지 |
| 둘째 래퍼 2줄 글자 겹침 | Chromium 112와 WebKit 16.4 모두 임시 페이지 제목 너비 160에서 "가까운"과 "주유소는?" 2줄, 둘째 래퍼 높이 74, 화면 배율 2에서 줄별 글자만 표시한 캡처 비교로 위아래 줄 글자 겹침 화소 0, 윗줄 글자 아래 끝과 아랫줄 글자 위 끝 간격 2.5 |
| 너비 320, 1280 | Chromium 112와 WebKit 16.4 모두 제목 너비 280, 1240에서 두 줄 유지, 제목 높이 88 |
| 반경 선택 포커스 | Chromium 112와 WebKit 16.4 모두 트리거 글자, 화살표, 여백 클릭으로 열고 닫을 때 포커스 트리거, 포커스 링 없음, 키보드 Tab 포커스, Enter 열기, Escape 닫기 시 포커스 트리거와 포커스 링 2px solid 표시 |
| 반경 변경 | 3km에서 1km 선택 시 onRadiusChange 1회 호출, 값 1, 트리거 문구 1km, aria-label "반경 1km, 반경 변경", Storybook Controls radius 3에서 1로 연동, Controls 확인은 Chromium 112 |
| 스타일 값 | header flex column 간격 4, 제목 div flex column aggro 30 700 -0.51px 높이 88, 첫째 래퍼 flex row wrap center gap 0 12, "내 주변" span과 둘째 래퍼 30 700 줄 높이 30 패딩 7 0 높이 44, 둘째 래퍼 word-break keep-all, Select 트리거 높이 44, aria-hidden 없음, 안내 문구 14 400 19.6 gray 70, 제목 아래 간격 4, Chromium 112와 WebKit 16.4 같음 |
| 읽는 순서 | Chromium 112와 WebKit 16.4 접근성 트리 모두 area 표시 글자, combobox "반경 {radius}km, 반경 변경", "가까운 {target 표시}는?" 글자, 안내 문구 순서, heading 없음, 3개 예시 같음, 44 상자 구조 변경 후 순서 변경 없음 |
| 문구 | 내 주변, 이 주변, 주유소, 충전소, 안내 문구 지시문과 같음 |
| 콘솔 오류 | 0건 |
| WebKit 16.4 | Next 임시 페이지에서 스타일, 문구, 반경 변경, 44 상자 높이, 기준선, 목록 위치, 줄바꿈 확인, 제목 높이 88로 Chromium 112와 같음, 임시 페이지는 확인 후 삭제 |
| Firefox 111 | 실행 환경 없음, 미확인 |
| 기존 컴포넌트 | 기존 컴포넌트 파일 변경 없음, 전체 스토리 addon-a11y 위반 0건 |

사용자 확인 항목
| 항목 | 기기 |
| 제목 안 반경 선택 화면 낭독기 읽기 | iOS VoiceOver |
