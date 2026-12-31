# SideProject

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, 파란 영역의 SIDE PROJECT
- 파일: src/components/main/side-project/SideProject.tsx, SideProject.module.scss, SideProject.stories.tsx
- 데이터: src/data/side-project.json
- 사용 컴포넌트: next/image
- layer: components
- 작성 범위: "화면을 만든다" 단계가 선택된 정지 화면, 스크롤 고정, 폰 화면 전환, 단계 클릭은 작성하지 않음

## props
- 없음

## 구조
```
section#projects.side-project
└ div.body
  ├ h2.label
  │ ├ span.label-mark aria-hidden="true" #
  │ └ span.label-text SIDE PROJECT
  ├ h3.title 내 주변, 가까운 주유소는?
  ├ p.description
  ├ ol.steps role="list"
  │ └ li.step, 3번 반복, 선택된 단계에 is-active와 aria-current="step"
  ├ dl.specs
  │ └ div.spec, 2번 반복
  │   ├ dt.spec-term
  │   └ dd.spec-text
  ├ div.phone
  │ └ div.device
  │   ├ Image.screen src/assets/images/main/phone-complete.png alt="완성된 주유소 화면"
  │   └ Image.frame src/assets/images/main/phone-frame.png alt=""
  └ div.links
    ├ a.link target="_blank" rel="noopener"
    │ ├ span.link-text 스토리북
    │ └ span.sr-only 새 창 열림
    └ a.link data-variant="secondary"
      └ span.link-text 웹사이트
```
- body 자식: label, title, description, steps, specs, phone, links 7개를 형제로 유지, 감싸는 요소 추가 금지
- 고정 예정: label, steps, phone, links는 이후 body 안에서 sticky로 고정할 대상
- 마크업 순서: 모든 화면에서 동일, 화면별 배치는 CSS로만 변경
- 문구와 링크: src/data/side-project.json의 title, description, steps, specs, links
- 줄바꿈: description, specs text, steps의 \n을 white-space pre-line으로 출력
- 선택된 단계: SideProject.tsx의 ACTIVE_STEP_INDEX, 마지막 단계 "화면을 만든다"

| links text | href | variant |
| --- | --- | --- |
| 스토리북 | https://near-fuel-storybook.vercel.app, 새 창 | 없음 |
| 웹사이트 | 빈 문자열, 주유소 페이지 완성 후 /near-fuel | secondary |

- href: 빈 문자열이면 href 없이 출력, side-project.json에 주소를 넣으면 href 출력
- variant: 값이 있을 때만 data-variant 출력

## 스타일
| 대상 | 값 |
| --- | --- |
| side-project | 배경 $main blue |
| body | grid, 영역 --sideproject-body-areas, 열 --sideproject-body-columns, 최대 폭 v.$main-width content + 좌우 여백 * 2, 좌우 여백 --sideproject-body-padding-x, 가로 가운데 |
| label | mx.flex 가로 배치, 세로 가운데, 간격 6, 위 여백 --sideproject-label-margin-top |
| label-mark | S-Core Dream 크기 fn.fluid 24~32 900, 줄 높이 1, 자간 0, 색 $main green |
| label-text | S-Core Dream 크기 fn.fluid 18~24 600, 줄 높이 fn.fluid 24~32, 자간 0, 색 $text white |
| title | S-Core Dream 크기 fn.fluid 26~48 최대 너비 1280 600, 줄 높이 1.4, 자간 -0.03em, 색 $text white, 위 여백 mx.fluid 12~19, 정렬 --sideproject-align |
| description | 위 여백 mx.fluid 12~20, white-space pre-line |
| description, spec-term, spec-text | S-Core Dream 크기 fn.fluid 14~18, 줄 높이 fn.fluid 24~30, 자간 -0.02em, 색 $text white, 정렬 --sideproject-align, 굵기 spec-term 600, 그 외 500 |
| steps | grid, 열 --sideproject-steps-columns, 위 여백 --sideproject-steps-margin-top |
| step | S-Core Dream 크기 fn.fluid 16~24 최대 너비 1280, 굵기 --sideproject-step-font-weight, 줄 높이 글자 크기 * 1.4, 자간 -0.02em, 색 --sideproject-step-color $main blue-light, position relative, 위 안쪽 여백 점 영역 32 + 간격 10, 정렬 --sideproject-align |
| 점 | step의 ::after, position absolute, 크기 --sideproject-dot-size, 배경 --sideproject-dot-bg-color, 테두리 --sideproject-dot-border-width $main green, 모서리 radius full, 중심 위치는 점 영역 높이 32의 가운데와 --sideproject-dot-left |
| 선 | 마지막 단계를 제외한 step의 ::before, position absolute, 위 15, 왼쪽 --sideproject-dot-left, 너비 100%, 두께 2, 배경 $text white 4와 투명 4를 반복하는 linear-gradient |
| 선택된 단계 | step.is-active에서 점 크기 24, 배경 $main blue, 테두리 6, 굵기 500, 글자색 $text white |
| specs | grid, 간격 12, 위 여백 --sideproject-specs-margin-top |
| spec-text | white-space pre-line |
| phone | 위 여백 --sideproject-phone-margin-top, overflow hidden |
| device | position relative, 높이는 frame 이미지 비율 872:1832 |
| screen | position absolute, device 너비 520 기준 left 14, top 14, width 492, height 1064, 모서리 56을 device와 screen 크기 대비 백분율로 작성 |
| frame | position relative |
| links | position relative, mx.flex 가로 배치, 간격 12, 최대 너비 100%, 배치 영역 --sideproject-links-grid-area |
| link | mx.flex 가로 세로 가운데, 너비 mx.fluid 140~180, min-width 0, 높이 mx.fluid 48~56, 좌우 안쪽 여백 16, 배경 --sideproject-link-bg-color, 모서리 radius full, 배경색 transition 0.3초, mx.focus-ring $text white |
| link-text | S-Core Dream 크기 fn.fluid 16~18 600, 자간 -0.02em, 색 --sideproject-link-text-color, mx.ellipsis-single |

| 버튼 | 평소 | 마우스 오버 | 누름 |
| --- | --- | --- | --- |
| 스토리북 | 배경 $main green, 글자 $main gray-100 | 배경 $main green-bright | 배경 $main green-dark |
| 웹사이트 | 배경 $main gray-100, 글자 $text white | 배경 $main gray-80 | 배경 $gray 100 |

- 마우스 오버: mx.hover-only 사용, 바뀌는 값은 CSS 변수로 선언하고 마우스 오버, 누름, data-variant 규칙에서 변수만 변경
- link-text 줄 높이: html의 1.5 상속
- screen 백분율: device 높이 520 * 1832 / 872 기준으로 top, height를 계산하고 모서리는 가로 56 / 492, 세로 56 / 1064로 계산
- 폰 아래 선: phone의 overflow hidden으로 device 아래쪽을 파란 영역 아래 선에서 잘라냄
- z-index: 작성하지 않고 마크업 순서로 표시
- 점과 선 표시 순서: 마크업 순서로 다음 단계의 점이 앞 단계의 선 위에 표시
- links 표시 순서: links의 position relative로 마크업 순서대로 phone 이미지 위에 표시
- CSS 변수 기본값: side-project에 선언, 화면 규칙, step의 is-active 규칙, link의 data-variant와 마우스 오버, 누름 규칙에서 변수만 변경

화면별 배치
| 대상 | 1023 이하 | 1024 이상 |
| --- | --- | --- |
| 영역 높이 | 내용 높이 | fn.fluid-height 768~1100 |
| body 좌우 여백 | 767 이하 v.$screen-padding-x mobile, 768 이상 v.$screen-padding-x tablet | v.$screen-padding-x pc |
| body 열 | 한 열 minmax(0, 1fr), 항목 가로 가운데 | 두 열 fn.fluid 240~520 최대 너비 1280과 1fr, 행 repeat(5, auto) 1fr, 열 간격 fn.fluid 24~80 최대 너비 1280, 높이 100% |
| 배치 영역 | label, title, description, steps, specs, phone 순서 | 첫 열 전체 행 phone, 둘째 열 label, title, description, steps, specs, links 순서 |
| 정렬 | 가운데 | 왼쪽 |
| label 위 여백 | 76 | fn.fluid-height 76~246 |
| steps 위 여백 | fn.fluid 40~72 | fn.fluid-height 48~92 |
| specs 위 여백 | fn.fluid 28~88 | fn.fluid-height 48~88 |
| phone 위 여백 | fn.fluid 28~40 | fn.fluid-height 64~120 |
| links | phone 영역에 겹침, align-self end, 아래 여백 16 | links 영역, 위 여백 fn.fluid-height 36~56 |
| phone 크기 | 너비 fn.fluid 280~440, 최대 너비 100%, 비율 872 : 1832 * 0.88, 최대 높이 max(240, 100svh - 고정 영역 높이) | 첫 열 너비, 영역 아래 선까지 |
| step 높이 --sideproject-step-height | 767 이하 위 안쪽 여백 + 줄 높이 * 2, 768 이상 위 안쪽 여백 + 줄 높이 | 사용하지 않음 |
| steps | 너비 100%, 최대 너비 mx.fluid 343~560, 같은 너비 세 칸 repeat(3, 1fr), 점 중심은 칸 가운데 | 첫째, 둘째 칸 너비 fn.fluid 64~200 최대 너비 1280, 마지막 칸 auto, 점 중심은 글자 시작에서 오른쪽 10 |
| step 줄바꿈 | 767 이하 pre-line으로 두 줄, 768~1023 nowrap | nowrap |
| spec | 라벨 아래 내용 | grid, 라벨 너비 fn.fluid 80~110 최대 너비 1280, 라벨 오른쪽 내용 |

- 화면 구분: mx.mobile-max, mx.tablet, mx.tablet-max, mx.pc
- fn.fluid-height: 화면 높이 768~1100 사이에서 min~max를 비례 계산, clamp와 svh 사용
- 1023 이하 phone 너비: 화면 높이와 관계없이 화면 너비 기준 fn.fluid 280~440으로 변경
- 1023 이하 phone 높이: 폰 이미지 높이의 88%까지 표시, 최대 높이가 더 작으면 최대 높이까지 표시, 나머지 아래쪽은 phone의 overflow hidden으로 숨김
- 고정 영역 높이: label 위 여백, label 높이, steps 위 여백, step 높이, phone 위 여백의 합, 기기 화면에서 label, steps, phone, links를 한 화면에 표시하기 위한 값
- 최대 높이 최소 240: 화면 높이가 낮아 최대 높이가 240이 되면 phone 아래쪽이 화면 아래로 넘침
- 1023 이하 body 열: minmax(0, 1fr)로 버튼 최소 너비 합이 화면보다 넓어도 열이 늘어나지 않고 links 최대 너비 100% 안에서 버튼 너비가 줄어듦
- 1024 이상 steps 마지막 칸: 뒤에 선이 없어 auto로 글자 너비만 사용, 세 칸을 모두 칸 너비로 두면 마지막 칸 상자가 화면 오른쪽 끝을 넘어 가로 스크롤 발생
- 1024 이상 둘째 열: 1fr의 최소 크기가 steps 두 칸 너비와 마지막 단계 글자 너비의 합이라 남은 너비보다 steps가 넓으면 그 너비까지 늘어남

## 동작과 접근성
- 시맨틱 태그: section, h2, h3, p, ol, dl, a
- section id: projects, Gnb의 Projects 링크 #projects 이동 대상
- 제목 순서: About의 h2, h3 다음 h2, 제목 h3
- label-mark: aria-hidden="true"로 낭독 제외, h2 접근성 이름 "SIDE PROJECT"
- steps: ol에 role="list" 지정
- 선택된 단계: aria-current="step"
- frame 이미지: alt=""로 낭독 제외
- 이미지 로드: 지연 로드, sizes는 src/constants/image-width.ts의 IMAGE_WIDTH.phone과 src/constants/breakpoint.ts의 BREAKPOINT.tablet으로 계산
- href 없는 링크: 포커스 대상에서 제외, 주소를 넣으면 Tab 이동 대상에 포함
- 선택되지 않은 단계의 명도 대비 3.61:1은 사용자가 확정한 값, 검토에서 위반 항목으로 분류하지 않음

## 스토리
- title "Components/SideProject", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
