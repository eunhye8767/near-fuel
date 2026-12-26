[공통]
- 공통 기준: .claude/rules/component.md
- 색: #1D232B gray 90, #5A6B87 gray 70, #6A7690 gray 60, #EDEEF3 gray 10, #1A73E8 blue 70
- 임시 스토리: 이번에 만드는 컴포넌트의 src/stories/placeholder 스토리와 components.ts 항목 삭제, 대상 RadiusSelect, Empty, Error, PageTitle, UpdateInfo
- README 11.1 변수 표: RadiusSelect radiusselect 행은 Select select로 변경, Error 행이 있으면 삭제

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
| 기존 컴포넌트 | 기존 컴포넌트 파일 변경 없음, 전체 스토리 addon-a11y 위반 0건 |

사용자 확인 항목
| 항목 | 기기 |
| 제목 안 반경 선택 화면 낭독기 읽기 | iOS VoiceOver |
