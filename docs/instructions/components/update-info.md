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

[4. UpdateInfo]
위치: src/components/update-info/UpdateInfo.tsx, UpdateInfo.module.scss, UpdateInfo.stories.tsx
layer: @layer ui

props
| prop | 내용 |
| target | 'gas', 'ev' |
| fetchedAt | 데이터를 받아온 시각, Date |

target 표시, UpdateInfo 안에만 선언
| target | 정렬 | 출처 |
| gas | 최저가순 | 오피넷 |
| ev | 가까운순 | 한국환경공단 |

구조
- h2: 정렬 문구
- p: 점, "{HH:mm} 기준", 구분 원, "출처 {출처}"
- 시각: time 태그, dateTime은 ISO 문자열, 표시는 Intl.DateTimeFormat ko-KR, 2자리 시와 분, hourCycle h23, timeZone Asia/Seoul
- 점: .basis ::before
- 구분 원: "{HH:mm} 기준 " span에 separator-dot mixin, 원형, 색은 기준 문구 글자색, 문구에 가운뎃점 글자 없음

시안 값, V2GasBrand, V2EvEmpty
| 대상 | 값 |
| 배치 | flex, 세로 가운데, 양 끝 정렬, 간격 8 |
| 정렬 문구 | 18 bold, gray 90 |
| 기준 문구 | 14 regular, gray 60, inline-flex, 세로 가운데, 간격 6 |
| 점 | 5, 원형, blue 70 |
| 구분 원 | 시안 가운뎃점 글자의 Chromium 112 렌더링 크기와 위치, 기준 문구 글자색 |

README 전기 충전 가격 미표시 사유
- "6.2. 한국환경공단 요청, 응답" 아래에 "6.2.1. 가격 미표시 사유" 추가, 6.2의 "작성 예정"은 유지, 목차 변경 없음
- 내용: 한국환경공단 충전기 정보 API에 요금 항목 없음, 충전소별 요금을 전국 단위로 제공하는 API 없음, 요금은 운영사, 충전 속도, 회원 여부에 따라 다름, 요금표를 직접 관리하면 갱신 부담 발생, 전기 탭은 가까운순 정렬과 최대 출력 표시로 대체

스토리
- title "Components/UpdateInfo"
- 주유소, 충전소, fetchedAt Controls date

[결과]

시안 값과 적용 값
| 대상 | 시안 값 | 적용 값, 토큰 |
| 배치 | flex none, flex, 세로 가운데, 양 끝 정렬, 간격 8 | mx.flex(flex, row, center, space-between), fn.rem(8) |
| 정렬 문구 | h2, 18px 700, #1D232B, line-height normal, letter-spacing 없음 | h2, typo.body('l', 'bold'), color.$gray '90', line-height 1.5, letter-spacing -0.04em |
| 기준 문구 | p, display flex, 세로 가운데, 간격 6, 14px, #6A7690, line-height normal, letter-spacing 없음 | p, mx.flex(flex, row, center), fn.rem(6), typo.body('s'), color.$gray '60', line-height 1.5, letter-spacing -0.04em |
| 점 | span aria-hidden, 너비와 높이 5, border-radius 50%, #1A73E8 | .basis ::before, content '', mx.size(fn.rem(5)), v.$radius 'full', background-color color.$blue '70', flex-shrink 0 |
| 시각 | 00:00 글자 | time, dateTime은 toISOString(), 표시는 Intl.DateTimeFormat ko-KR, 2자리 시와 분, hourCycle h23, timeZone Asia/Seoul |
| 문구 | 시각, 기준, 가운뎃점, 출처 오피넷 순서, 충전소 출처 한국환경공단 | 시각, 기준, 구분 원, 출처 {source} 순서, TARGETS gas 오피넷, ev 한국환경공단 |
| 구분 원 | 가운뎃점 글자, Chromium 112 렌더링 글꼴 .SF NS 14px, 글자 폭 4.006, 잉크 1.777 × 1.777, 잉크 아래 기준선 위 3.083, "준" 오른쪽에서 잉크 왼쪽 4.896, 잉크 오른쪽에서 "출" 왼쪽 4.897, #6A7690 | "{HH:mm} 기준 " span에 mx.separator-dot, ::after content '', mx.size(fn.rem(1.78)), display inline-block, 앞뒤 공백과 margin-inline fn.rem(1.94), vertical-align fn.rem(3.08), background-color currentcolor, v.$radius 'full' |
| 충전소 정렬 문구 | V2Ev, V2EvEmpty 최저가순 | 지시 기준 가까운순 |

CSS 변수 목록
| 구분 | 변수 |
| 배치 | --updateinfo-gap |
| 정렬 문구 | --updateinfo-title-color |
| 기준 문구 | --updateinfo-text-color, --updateinfo-text-gap |
| 점 | --updateinfo-dot-size, --updateinfo-dot-color |
| 구분 원 | --updateinfo-separator-size, --updateinfo-separator-margin, --updateinfo-separator-baseline-offset |

명도 대비
| 대상 | 대비 | 기준 | 결과 |
| 정렬 문구 gray 90, 배경 white | 15.82 | 4.5 | 통과 |
| 기준 문구 gray 60, 배경 white | 4.56 | 4.5 | 통과 |
| 점 blue 70, 배경 white | 4.51 | 3 | ::before 장식, 기준 대상 아님 |
| 구분 원 gray 60, 배경 white | 4.56 | 3 | ::after 장식, 기준 대상 아님 |

최소 지원 브라우저
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| CSS 변수 선언 | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Firefox 31 2014.07 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| var() | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Firefox 31 2014.07 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rem | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 3.6 2010.01 출시, Safari 5 2010.06 출시, iOS Safari 4 2010.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| display: flex | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| display: inline-block | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-flow | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 28 2014.03 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| align-items | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| justify-content | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| flex-shrink | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Firefox 20 2013.04 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink |
| gap, flex 레이아웃 | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Firefox 63 2018.10 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap |
| vertical-align | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align |
| width | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width |
| height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| margin-inline | Chrome 87 2020.11 출시, Edge 87 2020.11 출시, Firefox 66 2019.03 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline |
| background-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| ::before | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::before |
| ::after | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after |
| :not() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not |
| :last-of-type | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 3.5 2009.06 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:last-of-type |
| content | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content |
| border-radius | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color |
| font-family | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family |
| font-size | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size |
| font-weight | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight |
| line-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height |
| letter-spacing | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing |
| currentColor | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1.5 2005.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value |
| @layer | Chrome 99 2022.03 출시, Edge 99 2022.03 출시, Firefox 97 2022.02 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 18.0 2022.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| h2 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/Heading_Elements |
| p | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/p |
| span | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/span |
| div | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/div |
| time datetime | Chrome 62 2017.10 출시, Edge 14 2016.08 출시, Firefox 22 2013.06 출시, Safari 7 2013.10 출시, iOS Safari 4 2010.06 출시, 삼성 인터넷 8.0 2018.07 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/time |
| class | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| Intl.DateTimeFormat() | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Firefox 29 2014.04 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat() hourCycle 옵션 | Chrome 73 2019.03 출시, Edge 18 2018.10 출시, Firefox 58 2018.01 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 11.0 2019.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat() timeZone 옵션 | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Firefox 29 2014.04 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat() IANA 시간대 이름 | Chrome 24 2013.01 출시, Edge 14 2016.08 출시, Firefox 52 2017.03 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat.prototype.format() | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Firefox 29 2014.04 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format |
| Date.prototype.getTime() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime |
| Date.prototype.toISOString() | Chrome 3 2009.09 출시, Edge 12 2015.07 출시, Firefox 1 2004.11 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString |
| Number.isNaN() | Chrome 25 2013.02 출시, Edge 12 2015.07 출시, Firefox 15 2012.08 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN |
| Object.freeze() | Chrome 6 2010.09 출시, Edge 12 2015.07 출시, Firefox 4 2011.03 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze |

추가한 파일
| 파일 | 내용 |
| update-info.md | 지시문, 결과 |
| UpdateInfo.tsx, UpdateInfo.module.scss | 기준 정보 컴포넌트, 스타일 |
| UpdateInfo.stories.tsx | 주유소, 충전소 예시, fetchedAt Controls date |

수정한 파일
| 파일 | 내용 |
| components.ts | 임시 스토리의 UpdateInfo 항목 삭제 |
| 임시 스토리 UpdateInfo.stories.tsx | 삭제 |
| README.md | 폴더 구조에 update-info/ 추가, 6.2 아래 6.2.1 가격 미표시 사유 추가, 11.3 layer 표 ui에 UpdateInfo 추가 |

확인
| 확인 항목 | 결과 |
| 확인 환경 | Playwright 1.32.3의 Chromium 112, WebKit 16.4 |
| pnpm build, pnpm lint:css, tsc | 통과 |
| pnpm lint | 통과, eslint.config.mjs 제외 목록에 storybook-static 추가 후 오류와 경고 0건 |
| W3C CSS 검사 | 로컬 css-validator, UpdateInfo CSS는 CSS Level 3 + SVG와 CSS Level 3 프로필 모두 오류 0건 |
| W3C HTML 검사 | 로컬 vnu, 임시 페이지 UpdateInfo 2개 오류 0건 |
| addon-a11y | addon-a11y와 같은 검사 범위로 전체 스토리 79개 위반 0건, UpdateInfo 2개 스토리 너비 360, 1280 모두 0건 |
| README 소스 | 소스 블록 19개 일치, UpdateInfo 작업으로 바뀐 소스 블록 대상 파일 없음 |
| 시안 값 같음 | 배치 flex, 세로 가운데, 양 끝 정렬, 간격 8, 정렬 문구 18 700 gray 90, 기준 문구 14 400 gray 60, 간격 6, 점 5, 원형, blue 70, 주유소와 충전소 출처 |
| 구분 원 값 결정 | Chromium 112 시안 가운뎃점 잉크 1.777은 크기 fn.rem(1.78), 잉크 아래 기준선 위 3.083은 vertical-align fn.rem(3.08), "준"에서 잉크까지 4.896과 Pretendard 공백 폭의 차이는 좌우 여백 fn.rem(1.94) |
| 시안 값 다름 | 구분 원 표시 방식, 시안 가운뎃점 글자, 지시 기준 separator-dot mixin ::after 원 |
| 시안 값 다름 | Chromium 112 구분 원, deviceScaleFactor 4 기준 화소 면적 시안 3.015, 적용 3.169, 중심 높이 기준선 위 시안 4.048, 적용 4, 크기 시안 1.777, 적용 1.773, 아래 기준선 위 시안 3.083, 적용 3.078, "준" 쪽 간격 시안 4.896, 적용 4.891, "출" 쪽 간격 시안 4.897, 적용 4.898, "준"과 "출" 사이 시안 11.57, 적용 11.563, 화소 면적과 중심 높이는 글자 안티앨리어싱과 원 요소 화소 맞춤 차이 |
| 시안 값 다름 | WebKit 16.4 구분 원, 시안 잉크 지름 1.947, "준"에서 중심 5.827, 중심에서 "출" 5.173, 적용 크기 1.766, "준" 쪽 간격 4.297, "출" 쪽 간격 3.937, "준"과 "출" 사이 시안 11, 적용 10 |
| 구분 원 측정 방법 | ~/check-tools/scripts/separator-check.mjs, Playwright 1.32.3의 Chromium 112와 WebKit 16.4, 뷰포트 390, deviceScaleFactor 4, 시안 V2GasBrand와 Next 임시 페이지 UpdateInfo 주유소, 충전소에서 "준" 오른쪽, "출" 왼쪽, 기준선을 측정하고 앞뒤 글자 2px 제외 범위 스크린샷의 배경 대비 잉크 비율 합으로 화소 면적과 중심 계산, 구분 원 ::after 상자 위치는 ~/check-tools/scripts/separator-box-check.mjs로 첫 span 오른쪽과 "기준 " 끝 공백 오른쪽 사이 거리에서 계산 너비를 빼고 양쪽 여백으로 나눠 계산, Chromium 112는 CDP DOM.getBoxModel 상자와 같음 |
| 구분 원 위치 이동 측정 | UpdateInfo를 가로, 세로 각각 0부터 15/64px까지 1/64px 단위로 이동하면 Chromium 112 화소 면적 1.861, 2.605, 3.236, 중심 높이 3.75, 4, WebKit 16.4 화소 면적 2.41, 2.752, 3.146, 중심 높이 3.875, 4, 4.125로 바뀌고, 두 엔진 모두 "준"과 "출" 사이와 간격은 변동 없음 |
| 이전 기록과 차이 원인 | 간격과 "준"과 "출" 사이 이전 기록은 UpdateInfo.tsx에서 기준과 구분 원 사이, 구분 원과 출처 사이 공백을 {' '} 표현식에서 JSX 문자열 공백으로 바꾸기 전 측정값이고, 바꾸기 전 마크업을 임시 페이지에서 재현하면 Chromium 112 사이 11.57, 간격 4.898, WebKit 16.4 "준" 쪽 간격 4.891, 사이 10.594로 이전 기록과 같음 |
| 이전 기록과 차이 원인 | Chromium 112 현재 separator-dot mixin ::after 측정값 화소 면적 3.169는 span 원 요소 마크업 첫 기록 화소 면적 3.169와 같은 값이고, 중심 높이는 첫 기록 3.75, 현재 4로 다름, 첫 기록 화소 면적 3.169는 span 원 요소 마크업의 1/64px 위치 이동 전체에서 재현되지 않아 원인 확인하지 못함, 첫 기록 중심 높이 3.75는 세로 위치 이동에서 재현, 화소 면적 2.605는 span 원 요소 마크업을 임시 페이지 기본 위치 가로 0, 세로 0에서 측정한 값이고, 1/64px 위치 이동 256개 위치 중 78개 위치에서 같은 값 |
| 시안 값 다름 | 배치 flex none, 시안 있음, 지시문에 없어 미적용 |
| 시안 값 다름 | 줄 높이, 시안 normal, typo.body 1.5, 정렬 문구 높이 27 |
| 시안 값 다름 | letter-spacing, 시안 지정 없음, 적용 typo 기본값 -0.04em |
| 시안 값 다름 | 충전소 정렬 문구, 시안 최저가순, 지시 기준 가까운순 |
| 시각 표시 | 2026-12-25T09:05:00+09:00 입력 시 Asia/Seoul과 America/New_York 시간대 모두 표시 09:05, dateTime 2026-12-25T00:05:00.000Z |
| 문구 | 주유소 최저가순과 09:05, 기준, 구분 원, 출처 오피넷, 충전소 가까운순과 09:05, 기준, 구분 원, 출처 한국환경공단, 문구에 가운뎃점 글자 없음 |
| 스타일 값 | h2 18 700 gray 90, p 14 400 gray 60, 간격 6, 점 ::before 5 blue 70, 구분 원 ::after 원형 기준 문구 글자색, 좌우 여백 1.94, vertical-align 3.08, 크기 Chromium 112 1.7734, WebKit 16.4 1.7656, 행 높이 27, h2 27, p 21 |
| 콘솔 오류 | 0건 |
| WebKit 16.4 | Next 임시 페이지에서 시각 표시, 문구, 스타일 확인, 구분 원 크기와 간격 외 Chromium 112와 같음, 임시 페이지는 확인 후 삭제 |
| Firefox 111 | 실행 환경 없음, 미확인 |
| 기존 컴포넌트 | 기존 컴포넌트 파일 변경 없음, 전체 스토리 addon-a11y 위반 0건 |

사용자 확인 항목
| 항목 | 기기 |
| 시각 표시 | iOS Safari, Android 삼성 인터넷 |
| 구분 원 앞뒤 띄어 읽기 | iOS VoiceOver |
