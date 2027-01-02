# SideProject

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, 파란 영역의 SIDE PROJECT
- 파일: src/components/main/side-project/SideProject.tsx, motion.ts, SideProject.module.scss, SideProject.stories.tsx
- 데이터: src/data/side-project.json
- 사용 컴포넌트: InlineScript, next/image
- layer: components
- 작성 범위: 스크롤 고정과 감속, 다음 영역 연결, 스크롤에 따른 단계와 폰 화면 전환, 단계 클릭, 메뉴 이동과 키보드 이동, 동작 줄이기

## props
| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| children | ReactNode | 필수 | 고정된 동안 side-project 아래에 이어서 표시할 다음 영역, page.tsx에서 Archive, Contact, Footer 전달 |

## 구조
```
div.pin-area
├ section#projects.side-project
│ └ div.body
│   ├ h2.label
│   │ ├ span.label-mark aria-hidden="true" #
│   │ └ span.label-text SIDE PROJECT
│   ├ h3.title 내 주변, 가까운 주유소는?
│   ├ p.description
│   ├ dl.specs
│   │ └ div.spec, 2번 반복
│   │   ├ dt.spec-term
│   │   └ dd.spec-text
│   └ div.stage
│     ├ ol.steps role="list"
│     │ └ li.step, 3번 반복, 현재 단계에 is-active
│     │   └ button.step-button type="button", 현재 단계에 aria-current="step"
│     ├ div.phone
│     │ └ div.device
│     │   ├ div.screens
│     │   │ └ Image.screen draggable={false}, 3번 반복
│     │   └ Image.frame src/assets/images/main/phone-frame.png alt="" draggable={false}
│     └ div.links
│       ├ a.link target="_blank" rel="noopener"
│       │ ├ span.link-text 스토리북
│       │ └ span.sr-only 새 창 열림
│       └ a.link data-variant="secondary"
│         └ span.link-text 웹사이트
├ div.next-sections
│ └ children
└ InlineScript src/components/InlineScript.tsx
```

| 순서 | screen 이미지 | alt |
| --- | --- | --- |
| 1 | src/assets/images/main/phone-wireframe.png | 와이어프레임 화면 |
| 2 | src/assets/images/main/phone-design.png | 디자인 화면 |
| 3 | src/assets/images/main/phone-complete.png | 완성된 주유소 화면 |

- pin-area: side-project와 next-sections를 묶는 요소, next-sections가 고정되는 범위
- next-sections: 고정된 동안 side-project 위에 겹쳐 고정 영역 바로 아래에 다음 영역을 표시하는 요소
- stage: 1023 이하에서 steps, phone, links를 함께 고정하는 요소, 1024 이상에서는 display: contents로 steps, phone, links를 body 배치 영역에 배치
- 고정 대상: 1023 이하 label, stage, next-sections, 1024 이상 body, next-sections
- 마크업 순서: 모든 화면에서 동일, 화면별 배치는 CSS로만 변경
- 문구와 링크: src/data/side-project.json의 title, description, steps, specs, links
- 줄바꿈: description, specs text, steps의 \n을 white-space pre-line으로 출력
- 서버 렌더링 초기값: 첫 단계 is-active, 첫 번째 화면 표시
- 현재 단계: SideProject.tsx의 activeIndex state
- 계산 함수: 진행값, 화면 값, 감속 값은 motion.ts에 작성, 남은 고정 거리와 이벤트, 프레임 처리, 스타일 지정은 SideProject.tsx에 작성
- is-eased: 감속 적용 상태를 나타내는 pin-area의 클래스, 마운트 시 SideProject.tsx에서 추가

| links text | href | variant |
| --- | --- | --- |
| 스토리북 | https://near-fuel-storybook.vercel.app, 새 창 | 없음 |
| 웹사이트 | 빈 문자열, 주유소 페이지 완성 후 /near-fuel | secondary |

- href: 빈 문자열이면 href 없이 출력, side-project.json에 주소를 넣으면 href 출력
- variant: 값이 있을 때만 data-variant 출력

## 스타일
| 대상 | 값 |
| --- | --- |
| pin-area | CSS 변수 선언 |
| pin-area 아래 공간 | pin-area의 ::after, display block, 높이 --sideproject-scroll-length + --sideproject-ease-length * 2 |
| side-project | overflow clip, 배경 $main blue |
| next-sections | 위 여백 --sideproject-scroll-length * -1 - 1px, 동작 줄이기에서 position relative, 바로 아래 자식 scroll-margin-top --sideproject-scroll-rest * -1, 동작 줄이기 미설정 시 배경 $main gray-90 |
| body | grid, 영역 --sideproject-body-areas, 열 --sideproject-body-columns, 최대 폭 v.$main-width content + 좌우 여백 * 2, 좌우 여백 --sideproject-body-padding-x, 가로 가운데 |
| label | mx.flex 가로 배치, 세로 가운데, 가로 정렬 --sideproject-label-justify, 간격 6, 1023 이하 배경 $main blue |
| label 아래 글자 가리기 | 1023 이하, 동작 줄이기 미설정 시 label의 ::after, position absolute, inset 100% 0 auto, 높이 --sideproject-label-fade-height, 배경 아래 방향 linear-gradient $main blue 12%, 불투명도 76% 36%, 불투명도 26% 72%, 불투명도 0 100% |
| label-mark | S-Core Dream 크기 fn.fluid 24~32 900, 줄 높이 1, 자간 0, 색 $main green |
| label-text | S-Core Dream 크기 fn.fluid 18~24 600, 줄 높이 fn.fluid 24~32, 자간 0, 색 $text white |
| title | S-Core Dream 크기 fn.fluid 26~48 최대 너비 1280 600, 줄 높이 1.4, 자간 -0.03em, 색 $text white, 위 여백 mx.fluid 12~19, 정렬 --sideproject-align |
| description | 위 여백 mx.fluid 12~20, white-space pre-line |
| description, spec-term, spec-text | S-Core Dream 크기 fn.fluid 14~18, 줄 높이 fn.fluid 24~30, 자간 -0.02em, 색 $text white, 정렬 --sideproject-align, 굵기 spec-term 600, 그 외 500 |
| steps | grid, 열 --sideproject-steps-columns, 위 여백 --sideproject-steps-margin-top |
| step | 현재 단계 is-active에서 --sideproject-step-font-weight를 300에서 500으로 변경 |
| step-button | display block, 너비 100%, S-Core Dream 크기 fn.fluid 16~24 최대 너비 1280, 굵기 --sideproject-step-font-weight, 줄 높이 글자 크기 * 1.4, 자간 -0.02em, 색 color-mix로 $main blue-light에 $text white를 도착 비율만큼 혼합, position relative, 위 안쪽 여백 점 영역 32 + 간격 10, 정렬 --sideproject-align, mx.focus-ring $text white, 위 스크롤 여백 mx.gnb-scroll-margin으로 v.$gnb top + v.$gnb height + 8 |
| 점 | step-button의 ::after, position absolute, 크기 24, 위 4, 왼쪽 --sideproject-dot-left - 12, 모서리 radius full, scale (2 + 도착 - 넘어감) / 3, 배경 radial-gradient |
| 선 | 마지막 단계를 제외한 step-button의 ::before, position absolute, 위 15, 왼쪽 --sideproject-dot-left, 너비 100%, 두께 2, 배경 색 4와 투명 4를 반복하는 repeating-linear-gradient 두 겹, 위 $main green 너비 --sideproject-line-count * 8, 아래 $text white 너비 100% |
| specs | grid, 간격 12, 위 여백 --sideproject-specs-margin-top |
| spec-text | white-space pre-line |
| phone | 위 여백 --sideproject-phone-margin-top, overflow hidden |
| device | position relative, 높이는 frame 이미지 비율 872:1832, user-select none |
| screens | position absolute, device 너비 520 기준 left 14, top 14, width 492, height 1064, 모서리 56을 device와 screens 크기 대비 백분율로 작성, overflow hidden |
| screen | position absolute, inset 0, 너비와 높이 100%, translate --sideproject-screen-shift * 100% 0, filter brightness(1 - --sideproject-screen-dim * 0.3) |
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

| 단계 상태 | 점 | 글자 |
| --- | --- | --- |
| 아직 도착하지 않은 단계 | 흰 점 16 | $main blue-light, 굵기 300 |
| 현재 단계 | 테두리 6 $main green, 안쪽 $main blue, 크기 24 | $text white, 굵기 500 |
| 지난 단계 | $main green 점 16 | $text white, 굵기 300 |

- 점 안쪽 반지름: 12.5 - (도착 + 넘어감) * 6.5, 안쪽 색은 $text white에 $main blue를 도착 비율만큼 혼합, 반지름 앞뒤 0.4px은 두 색의 경계 구간
- 점 테두리: border는 두께가 정수 px로만 바뀌어 전환 중 모양이 어긋나므로 radial-gradient로 작성

| CSS 변수 | 기본값 | 값 |
| --- | --- | --- |
| --sideproject-step-arrive | 0, 첫 단계 1 | 단계에 도착한 비율 0~1 |
| --sideproject-step-leave | 0 | 다음 단계로 넘어간 비율 0~1 |
| --sideproject-line-count | 0 | 연두색 선 조각 개수 |
| --sideproject-screen-shift | 1, 첫 화면 0 | 화면 너비 대비 오른쪽 이동 비율 |
| --sideproject-screen-dim | 0 | 화면의 어두운 비율 0~1 |

- 위 CSS 변수 5개: SideProject.tsx에서 li.step과 Image.screen마다 지정
- screens 백분율: device 높이 520 * 1832 / 872 기준으로 top, height를 계산하고 모서리는 가로 56 / 492, 세로 56 / 1064로 계산
- 폰 아래 선: phone의 overflow hidden으로 device 아래쪽을 파란 영역 아래 선에서 잘라냄
- z-index: 작성하지 않고 마크업 순서로 표시, 뒤 순서의 screen이 앞 순서의 screen 위에 표시, next-sections가 side-project 위에 표시
- 점과 선 표시 순서: 마크업 순서로 다음 단계의 점이 앞 단계의 선 위에 표시
- links 표시 순서: links의 position relative로 마크업 순서대로 phone 이미지 위에 표시
- CSS 변수 기본값: pin-area에 선언, 화면 규칙, step의 첫 단계와 is-active 규칙, screen의 첫 화면 규칙, link의 data-variant와 마우스 오버, 누름 규칙에서 변수만 변경

화면별 배치
| 대상 | 1023 이하 | 1024 이상 |
| --- | --- | --- |
| 영역 높이 | 내용 높이 | --sideproject-pin-height + --sideproject-scroll-length |
| body 좌우 여백 | 767 이하 v.$screen-padding-x mobile, 768 이상 v.$screen-padding-x tablet | v.$screen-padding-x pc |
| body 열 | 한 열 minmax(0, 1fr), 항목 가로 가운데 | 두 열 --sideproject-phone-width와 1fr, 열 간격 fn.fluid 24~80 최대 너비 1280 |
| body 행 | label 영역 높이, repeat(3, auto), calc(--sideproject-pin-height + --sideproject-scroll-length) | 1fr repeat(6, auto) 1fr, 높이 --sideproject-pin-height, 위 안쪽 여백 폰 시작 위치 |
| stage | grid, 배치 영역 steps, phone 순서, 열 minmax(0, 1fr), 항목 가로 가운데, 너비 100%, align-self start | display contents |
| 배치 영역 | label, title, description, specs, stage 순서 | 첫 열 전체 행 phone, 둘째 열 2~7행에 label, title, description, steps, specs, links 순서, 첫 행과 마지막 행의 둘째 열은 비움 |
| 정렬 | 가운데 | 왼쪽 |
| label 배치 | grid-area 1 / 1 / -1 / 2, place-self start stretch, 높이 label 영역 높이, 위 안쪽 여백 메뉴 아래 위치 | label 영역 |
| label 가로 정렬 --sideproject-label-justify | center | flex-start |
| steps 위 여백 | fn.fluid 40~72 | 48 |
| specs 위 여백 | fn.fluid 28~88 | 48 |
| phone 위 여백 | fn.fluid 28~40 | 0 |
| links | phone 영역에 겹침, align-self end, 아래 여백 clamp(16, --sideproject-pin-top + --sideproject-pin-height - 100svh + 16, 100lvh - 100svh + 16)로 폰 아래쪽에서 16, 주소창에 가려지는 높이만큼만 추가 | links 영역, 위 여백 48 |
| 폰 너비 --sideproject-phone-width | min(100vw - 좌우 여백 * 2, max(280, 남는 높이 / 보이는 비율)) | fn.fluid 330~390 최대 너비 1920 |
| phone 크기 | 너비 --sideproject-phone-width, 최대 너비 100%, 높이 폰 높이 | 첫 열 너비, 영역 아래 선까지 |
| step 높이 --sideproject-step-height | 767 이하 위 안쪽 여백 + 줄 높이 * 2, 768 이상 위 안쪽 여백 + 줄 높이 | 사용하지 않음 |
| steps | 너비 100%, 높이 --sideproject-step-height, 최대 너비 mx.fluid 343~560, 같은 너비 세 칸 repeat(3, 1fr), 점 중심은 칸 가운데 | 첫째, 둘째 칸 너비 fn.fluid 64~200 최대 너비 1280, 마지막 칸 auto, 점 중심은 글자 시작에서 오른쪽 10 |
| step-button 줄바꿈 | 767 이하 pre-line으로 두 줄, 768~1023 nowrap | nowrap |
| spec | 라벨 아래 내용 | grid, 라벨 너비 fn.fluid 80~110 최대 너비 1280, 라벨 오른쪽 내용 |

- 화면 구분: mx.mobile-max, mx.tablet, mx.tablet-max, mx.pc
- 보이는 비율: 1832 * 0.88 / 872, 폰 이미지 높이의 88%까지 표시하고 나머지 아래쪽은 phone의 overflow hidden으로 숨김
- 1023 이하 남는 높이: 100lvh - 고정된 steps 위치 - step 높이 - phone 위 여백
- 1023 이하 폰 높이: min(폰 너비 * 보이는 비율, max(240, 남는 높이))
- 메뉴 아래 위치: v.$gnb top + v.$gnb height + fn.fluid 16~24
- label 영역 높이: 메뉴 아래 위치 + label-mark 글자 크기 fn.fluid 24~32
- 1023 이하 고정된 steps 위치: label 영역 높이 + fn.fluid 24~32
- 1023 이하 label 행: 마지막 행까지 차지해 고정이 풀리는 지점까지 position sticky 유지
- 1023 이하 steps 높이: 브라우저마다 줄 높이의 소수점 처리가 달라도 stage 높이가 --sideproject-pin-height와 같도록 지정
- 폰 높이 최소 240: 화면 높이가 낮아 폰 높이가 240이 되면 phone 아래쪽이 화면 아래로 넘침
- 1023 이하 body 열: minmax(0, 1fr)로 버튼 최소 너비 합이 화면보다 넓어도 열이 늘어나지 않고 links 최대 너비 100% 안에서 버튼 너비가 줄어듦
- 1024 이상 폰 시작 위치: v.$gnb top + v.$gnb height + 16
- 1024 이상 글 세로 정렬: 첫 행과 마지막 행의 1fr로 label부터 links까지의 묶음을 보이는 폰의 위아래 가운데에 배치, 화면 높이와 관계없이 위치와 간격 고정
- 1024 이상 낮은 화면 높이: --sideproject-pin-height보다 낮으면 고정된 동안 폰 아래쪽이 화면 아래로 넘침, links 아래 위치보다 낮으면 links도 넘침
- 1024 이상 steps 마지막 칸: 뒤에 선이 없어 auto로 글자 너비만 사용, 세 칸을 모두 칸 너비로 두면 마지막 칸 상자가 화면 오른쪽 끝을 넘어 가로 스크롤 발생
- 1024 이상 둘째 열: 1fr의 최소 크기가 steps 두 칸 너비와 마지막 단계 글자 너비의 합이라 남은 너비보다 steps가 넓으면 그 너비까지 늘어남

## 고정과 감속
| CSS 변수 | 1023 이하 | 1024 이상 |
| --- | --- | --- |
| --sideproject-scroll-length | 0px, 동작 줄이기 미설정 시 310svh | 같음 |
| --sideproject-ease-length | 0px, 동작 줄이기 미설정이고 pin-area에 is-eased가 있으면 30svh | 같음 |
| --sideproject-pin-height | steps 위 여백 + step 높이 + phone 위 여백 + 폰 높이 | 폰 시작 위치 + 폰 너비 * 보이는 비율 |
| --sideproject-pin-top | 고정된 steps 위치 - steps 위 여백 | --sideproject-pin-space |
| --sideproject-pin-space | 0px | SideProject, Archive, Contact, Footer를 모두 표시하고 남는 화면 높이, 남는 높이가 없으면 0px |
| --sideproject-will-change | auto, 동작 줄이기 미설정이고 pin-area에 is-eased가 있으면 translate | 같음 |
| --sideproject-label-fade-height | 16, label의 style에 스크롤 위치에 따라 16~72 지정 | 사용하지 않음 |

- @property: --sideproject-scroll-length, --sideproject-ease-length, --sideproject-pin-height, --sideproject-pin-top을 syntax "<length>", inherits true, initial-value 0으로 @layer 밖에 등록, getComputedStyle로 px 값을 읽기 위한 등록
- stage, body, next-sections 고정: 동작 줄이기 미설정 시 @mixin -pin 적용, position sticky, top 기준값 + --sideproject-ease-length, 아래 여백 --sideproject-ease-length * 2 * -1, will-change --sideproject-will-change
- top 기준값: @mixin -pin의 인자, stage와 body는 기본값 --sideproject-pin-top, next-sections는 --sideproject-pin-top + --sideproject-pin-height - 1px
- next-sections 위치: 위 여백 --sideproject-scroll-length * -1 - 1px로 고정 전에도 고정 영역 바로 아래에 배치
- next-sections 1px 겹침: 감속 중 소수점 위치에서 폰과 Archive 사이에 side-project 배경이 보이지 않도록 side-project 아래쪽 1px 위에 표시, SideProject.tsx의 NEXT_OVERLAP과 같은 값
- pin-area 아래 공간: next-sections가 stage, body와 같은 스크롤 위치까지 고정되는 거리
- 1023 이하 label 고정: 동작 줄이기 미설정 시 position sticky, top 0, 아래 여백 --sideproject-pin-top + --sideproject-pin-height - label 영역 높이 - --sideproject-ease-length, will-change --sideproject-will-change, 고정이 풀리는 스크롤 위치가 stage와 같음
- 1023 이하 label 풀림: 고정이 풀리는 구간에서 stage와 같은 거리만큼 translate 지정, label, steps, phone, links가 함께 이동
- 1023 이하 글자 가리기: side-project가 화면 위로 28px 올라가는 동안 ::after 높이를 16에서 72로 변경, title, description, specs가 label에 가까워지면 경계선 없이 숨김
- 글자 가리기 높이 16: 고정 전 title 글자를 가리지 않는 크기
- 1024 이상 고정 위치: 화면 맨 위에서 --sideproject-pin-space만큼 아래, 고정 영역 높이는 폰 높이로 정해지고 고정 영역 아래에 Archive 표시
- --sideproject-pin-space 계산: max(0, 화면 높이 - --sideproject-pin-height - next-sections 높이 + 1), pin-area에 기본값 0px로 선언하고 pin-area의 style에 px로 지정, 동작 줄이기 설정 시 0px
- 남는 높이가 있는 화면: pin-area 바로 앞 영역인 About을 position sticky, top --sideproject-pin-space - About 높이로 고정 영역 위에 고정하고 스크롤로는 폰과 단계만 변경
- About의 position, top: SideProject.tsx에서 About의 style에 지정, 남는 높이가 없으면 제거
- 1023 이하 고정 위치: steps가 label 영역에서 fn.fluid 24~32 아래, 폰 너비가 화면 너비로 제한되면 남는 화면 아래쪽에 Archive 표시
- 감속: 고정 시작의 앞뒤 E 구간과 고정 끝의 앞뒤 F 구간에서 이동 대상의 translate로 이동 속도 변경, E와 F는 아래 감속 계산 값 기준
- 페이지 종료: 고정이 풀린 뒤 남는 스크롤 거리가 없으면 고정된 상태로 페이지 종료
- 이동 대상: 1023 이하 stage, label, next-sections, 1024 이상 body, next-sections, body의 position이 sticky인지로 구분
- 감속 적용 시점: 마운트 시 effect에서 is-eased를 추가하고 같은 실행에서 translate 지정, JS 실행 전에는 감속 없이 고정
- 감속 계산 시점: scroll 이벤트에서 계산하고 같은 실행에서 각 요소의 style에 직접 지정, 이전과 같은 값은 지정하지 않음
- translate를 부모의 CSS 변수로 지정 금지: 하위 전체 스타일을 다시 계산해 끊김 발생
- 길이 조회: --sideproject-scroll-length, --sideproject-ease-length, --sideproject-pin-top, --sideproject-pin-height는 마운트, side-project와 next-sections와 About의 크기 변경, 동작 줄이기 설정 변경 시에만 getComputedStyle로 읽어 pinRef에 보관
- 크기 변경: 지정한 translate와 --sideproject-label-fade-height를 지우고 이동 대상을 다시 구분한 뒤 --sideproject-pin-space, About의 고정, 감속 값 순서로 다시 계산
- 보던 위치 저장: 스크롤할 때 영역과 위치 저장, 고정이 시작되기 전에는 SideProject 위쪽부터 화면 세로 가운데까지의 px, 고정 중에는 고정 거리 비율, 그 뒤에는 화면 세로 가운데에 있는 영역의 높이 비율
- 보던 위치 복원: SideProject 크기가 바뀌면 감속을 다시 계산한 뒤 저장한 영역에서 저장한 px이나 비율로 스크롤, 다음 영역이나 About의 높이만 바뀌면 실행하지 않음
- effect 순서: 다른 effect가 pinRef의 값을 사용하므로 감속 effect를 가장 앞에 작성
- overflow clip: side-project에만 작성, 스크롤 영역을 만들지 않아 안쪽 position sticky 유지, pin-area에 overflow 작성 금지

| 감속 계산 값 | 계산 |
| --- | --- |
| D | --sideproject-scroll-length |
| E | --sideproject-ease-length |
| u | D - (side-project의 bottom - --sideproject-pin-top - --sideproject-pin-height), 범위 제한 없음 |
| a | (u + E) / (2 * E)를 0~1로 제한 |
| R | getScrollRoom, 고정이 풀린 뒤 페이지 끝까지 남는 스크롤 거리, max(0, pin-area의 bottom - 화면 높이 - (D - u)) |
| F | min(E, R) |
| S | getEndShift, u - D가 F * -1 이하이면 0, F보다 작으면 (u - D + F)^2 / (F * 4) * -1, F 이상이면 min(u - D, E) * -1 |

| 대상 | 지정하는 값 |
| --- | --- |
| 1024 이상 body, 1023 이하 stage, next-sections | translate 0 E * -1 * (1 - (1 - a)^2) + S |
| 1023 이하 label | translate 0 S |
| 1023 이하 label의 --sideproject-label-fade-height | 16 + 56 * (side-project의 top * -1 / 28을 0~1로 제한), rem으로 지정 |

## 화면 전환
- 스크롤 거리: --sideproject-scroll-length - (section의 bottom - --sideproject-pin-top - --sideproject-pin-height), 0~--sideproject-scroll-length로 제한 후 0~310으로 변환

| 거리 | 내용 |
| --- | --- |
| 0~40 | 1번 화면 유지 |
| 40~140 | 2번 화면으로 전환 |
| 140~170 | 2번 화면 유지 |
| 170~270 | 3번 화면으로 전환 |
| 270~310 | 3번 화면 유지 |

- 전환 비율: 구간 비율 x를 x * x * (3 - 2x)로 변환
- 목표값: 두 전환 비율의 합 0~2
- 진행값: 시간 기준 140ms로 목표값을 따라감, 한 프레임 최대 50ms, 차이 0.001 미만이거나 1.2 초과면 목표값으로 변경
- 크기 변경과 첫 실행: 진행값을 목표값으로 바로 변경

| 화면 값 | 계산 |
| --- | --- |
| shift | 첫 화면 0, 그 외 진행값 - (순서 - 1)을 0~1로 제한한 값을 1에서 뺀 값 |
| dim | (진행값 - 순서) / 0.4를 0~1로 제한 |

- 순서: 0부터 시작
- 이미 덮인 이전 화면: shift 0, dim 1, 화면에 보이지 않는 값
- 도착 비율: 진행값 - (순서 - 1)의 0.7~1 구간을 0~1로 바꾸고 x * x * (3 - 2x) 적용
- 넘어간 비율: 진행값 - 순서에 도착 비율과 같은 계산 적용
- 현재 단계 순서: 진행값 1.99 이상 2, 0.99 이상 1, 그 외 0
- 선 조각 너비: 루트 글자 크기 / 2, SCSS dash-width의 fn.rem(8)과 같은 너비
- 선 조각 개수: 단계 너비 / 선 조각 너비 * (진행값 - 순서)를 내림, 진행값 - 순서가 0.99 이상이면 단계 너비 / 선 조각 너비를 올림

## 단계 클릭
- 처리 없는 클릭: 전환 중이 아닐 때 해당 단계 유지 구간에 고정된 단계, 전환 중일 때 이동 중인 단계
- 스크롤: behavior instant로 해당 단계 유지 구간의 거리 35, 155, 275로 이동
- 전환: 클릭 시점의 진행값과 화면 값에서 시작해 0.7초 동안 클릭한 단계로 변경, 진행 비율 v는 1 - (1 - t)^3
- 시작 화면 값: 마지막으로 적용한 shift, dim을 변수에 보관해 사용
- 진행값: 시작 진행값 + (클릭한 단계 순서 - 시작 진행값) * v
- 도착 화면 값: 클릭한 단계 순서를 진행값으로 계산한 shift, dim
- 점, 선, 글자색, 현재 단계: 전환 중 진행값으로 계산

| 화면 값 | 전환 중 계산 |
| --- | --- |
| shift | 시작 shift + (도착 shift - 시작 shift) * v |
| dim, 도착 dim이 시작 dim과 같은 경우 | 시작 dim 유지 |
| dim, 도착 dim이 시작 dim보다 큰 경우 | 시작 dim + v / 0.4를 0~1로 제한 |
| dim, 도착 dim이 시작 dim보다 작은 경우 | 시작 dim과 (1 - v) / 0.4를 0~1로 제한한 값 중 작은 값 |

- 고정된 1번과 3번 사이의 이동: 2번 화면이 3번 화면과 같은 위치로 움직여 3번 화면에 가려짐
- 전환 중 스크롤: 전환 완료 후 스크롤 위치의 목표값을 따라감

## 동작 줄이기
- 고정, 감속, 스크롤에 따른 전환 없음, 폰 아래에 Archive가 이어짐
- is-eased, 이동 대상의 translate, label의 --sideproject-label-fade-height, About의 position과 top 제거
- 마운트 후 3번째 단계와 완성 화면 표시
- 단계 클릭: 스크롤 이동 없이 해당 화면으로 바로 변경
- 설정 변경 시 바로 반영

## 동작과 접근성
- 시맨틱 태그: section, h2, h3, p, dl, ol, button, a
- section id: projects, Gnb의 Projects 링크 #projects 이동 대상
- 제목 순서: About의 h2, h3 다음 h2, 제목 h3
- label-mark: aria-hidden="true"로 낭독 제외, h2 접근성 이름 "SIDE PROJECT"
- steps: ol에 role="list" 지정
- 현재 단계: 현재 단계의 button에 aria-current="step" 출력
- 단계 키보드 조작: Tab으로 이동, Enter와 Space로 해당 단계 선택
- 남은 고정 거리: max(0, side-project의 bottom - next-sections의 top - 1), getBoundingClientRect 기준
- --sideproject-scroll-rest: 메뉴로 이동할 때 더하는 남은 고정 거리, pin-area에 기본값 0px로 선언
- 메뉴 이동: document의 click을 캡처 단계에서 받아 링크 이동 전에 남은 고정 거리를 next-sections의 --sideproject-scroll-rest에 px로 지정
- 페이지 로딩 중 이동: 브라우저가 로딩이 끝날 때까지 주소의 id 위치로 이동을 반복하므로 링크 클릭과 주소의 id로 처음 열기에서 프레임마다 --sideproject-scroll-rest 갱신
- 주소의 id로 처음 열기: navigation type이 navigate이고 해당 요소가 next-sections 안에 있으면 마운트 시 --sideproject-scroll-rest를 지정하고 scrollIntoView 실행
- 하이드레이션 전 위치 보정: InlineScript로 첫 화면을 그리기 전에 --sideproject-scroll-rest를 지정하고 scrollIntoView를 한 번 실행, 로딩이 끝날 때까지 프레임마다 --sideproject-scroll-rest 갱신, 조건은 주소의 id로 처음 열기와 동일
- 새로 고침과 뒤로 가기: --sideproject-scroll-rest를 지정하지 않고 0px 유지, 위치는 브라우저의 기본 동작 사용
- 낮은 화면의 키보드 이동: 고정 영역인 1024 이상 body, 1023 이하 stage가 position sticky이고 고정이 풀리기 전에 고정 영역 안의 :focus-visible 요소의 bottom - 고정 영역의 top + --sideproject-pin-top이 화면 높이보다 크면 고정이 풀린 위치로 스크롤, 그 외에는 브라우저의 기본 포커스 이동 유지
- 낮은 화면의 스크롤 거리: getScroll의 length - moved + 요소의 bottom - 고정 영역의 top + --sideproject-pin-top - 화면 높이 + 16, behavior instant
- 낮은 화면의 스크롤 직후: 포커스 이벤트 뒤에 실행되는 브라우저의 기본 스크롤이 이전 translate로 위치를 계산하지 않도록 감속 값을 바로 갱신
- next-sections 키보드 이동 조건: document의 pointerdown과 keydown을 캡처 단계에서 확인해 마지막 입력이 keydown이고 포커스된 요소가 :focus-visible일 때만 실행, pointerdown 이후 포커스는 제외
- next-sections 키보드 이동: requestAnimationFrame으로 브라우저 기본 스크롤 이후 감속 값을 갱신하고, 요소 전체가 화면 안에 보이면 종료
- next-sections 스크롤 거리: 감속이 끝나는 위치까지 남은 거리인 getScroll의 length - moved + --sideproject-ease-length가 0보다 크면 그 거리만큼 스크롤하고 감속 값을 바로 갱신
- next-sections 요소 표시: 위 스크롤 이후 scrollIntoView block nearest, inline nearest 실행
- next-sections 스크롤 방식과 취소: 모두 behavior instant, 예약한 프레임은 다음 포커스와 언마운트 시 취소
- screen 이미지: 현재 단계가 아닌 이미지에 aria-hidden="true" 출력, 현재 단계의 이미지만 낭독
- frame 이미지: alt=""로 낭독 제외
- 이미지 로드: screen 3개는 화면 밖에 있는 이미지도 전환 전에 요청하도록 loading="eager", frame은 지연 로드, sizes는 src/constants/image-width.ts의 IMAGE_WIDTH.phone과 src/constants/breakpoint.ts의 BREAKPOINT.pc, BREAKPOINT.tablet으로 계산
- href 없는 링크: 포커스 대상에서 제외, 주소를 넣으면 Tab 이동 대상에 포함
- 선택되지 않은 단계의 명도 대비 3.61:1은 사용자가 확정한 값, 검토에서 위반 항목으로 분류하지 않음

## W3C CSS 검사
- @property, color-mix 안의 calc(): W3C 명세 문법이지만 검사기가 지원하지 않아 오류로 출력, 검토에서 위반 항목으로 분류하지 않음

## 스토리
- title "Components/SideProject", layout fullscreen
- Controls: children 제외

| 스토리 | 내용 |
| --- | --- |
| Default | children Archive와 Contact, QueryClient에 Contact 조회 결과 isAvailable true를 미리 지정해 API 요청 없음 |
