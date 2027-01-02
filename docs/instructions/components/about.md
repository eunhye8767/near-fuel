# About

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html, img "이은혜 사진"부터 p "LEE EUN HYE"까지
- 움직임 시안: docs/design/portfolio-main-design.zip의 about-motion.html, intro-motion.html
- 파일: src/components/main/about/About.tsx, AboutContent.tsx, AboutHeading.tsx, AboutIntro.tsx, AboutInfo.tsx, motion.ts, About.module.scss, About.stories.tsx, About.stories.module.scss
- 데이터: src/data/about.json
- 사용 컴포넌트: SvgIcon, next/image
- layer: components

## props
- 없음

## 구조
```
section.about About.tsx
└ div.content AboutContent.tsx
  ├ div.heading AboutHeading.tsx
  │ ├ p.name aria-hidden="true" LEE EUN HYE
  │ ├ Image.photo src/assets/images/main/profile.jpg alt="이은혜 사진"
  │ └ h2.title 글씨 애니메이션 중 is-writing, 글씨 전체 표시 후 is-written
  │   ├ span.sr-only About me
  │   ├ svg.about-writing write-about.svg aria-hidden="true"
  │   └ svg.me-writing write-me.svg aria-hidden="true"
  └ div.body
    ├ div.intro AboutIntro.tsx
    │ ├ div.profile
    │ │ ├ p.sr-only 원래 문장, greeting 효과 중에만 출력
    │ │ ├ p.greeting 안녕하세요. / b.greeting-name 이은혜 입니다.
    │ │ └ div.resume
    │ │   └ a.resume-link, 2번 반복
    │ │     ├ span.resume-text, labels 개수만큼 반복
    │ │     ├ SvgIcon.resume-icon external-link-line
    │ │     └ span.sr-only 새 창 열림
    │ ├ div.sr-only 원래 문장, description 효과 중에만 출력
    │ └ div.description
    │   └ p.description-text, 3번 반복
    └ div.info AboutInfo.tsx
      ├ div.info-group
      │ ├ h3.subtitle CONTACT
      │ └ dl.contact
      │   └ div.contact-item, 5번 반복
      │     ├ dt.term
      │     └ dd.detail
      │       └ a.link
      ├ div.info-group
      │ ├ h3.subtitle SKILLS
      │ └ ul.list role="list" data-columns="2"
      │   └ li.item, 7번 반복
      └ div.info-group
        ├ h3.subtitle TOOLS
        └ ul.list role="list"
          └ li.item, 4번 반복
```
- AboutContent.tsx, AboutHeading.tsx, AboutIntro.tsx, AboutInfo.tsx: 'use client' 컴포넌트, 스타일은 About.module.scss 사용
- About.tsx: 서버 컴포넌트, section과 AboutContent 출력
- AboutContent.tsx: About me 글씨 완료 여부, 소개 글 등장 완료 여부를 state로 관리
- AboutContent.tsx의 전달 props: AboutHeading에 onWritten, AboutIntro에 isWritten, onFinished, AboutInfo에 isIntroFinished
- AboutInfo.tsx: CONTACT, SKILLS, TOOLS 출력과 등장 순서 관리
- motion.ts: 시작 조건 확인 isTriggerReached, 소개 글 완료 전 CONTACT의 시작 조건 확인 isEarlyTriggerReached, 건너뛰기 조건 확인 isSkipReached, 전환 취소 cancelTransitions
- 등장 상태 클래스: greeting, description, resume, info-group에 표시를 시작하면 is-shown, 효과가 진행되는 동안 is-playing 추가
- 표시 순서: 이름 위에 사진, 사진 위에 글씨, 마크업 순서로 처리
- write-about.svg, write-me.svg: src/assets/images/motion에서 직접 import해 컴포넌트로 출력, SvgIcon은 정사각형으로 출력되어 사용하지 않음
- 문구와 링크: src/data/about.json의 documents, descriptions, contacts, skills, tools, 시안과 동일한 문구
- 목록 제목과 열 개수: AboutInfo.tsx의 LISTS 상수 배열, 항목은 about.json의 skills, tools

| documents labels | 링크 |
| --- | --- |
| 이력서, 경력기술서 | 시안의 이력서 링크와 동일 |
| 포트폴리오 기획서 | /files/portfolio-plan.pdf, 파일 위치 public/files |

- documents는 모두 새 창으로 열림
- 기획서 교체: 같은 이름의 파일로 교체, 코드 변경 없음

| contacts term | 표시 | 링크 | 새 창 |
| --- | --- | --- | --- |
| HP | 010-2990-8767 | tel:+82-10-2990-8767 | 아니요 |
| Email | leh8767@nate.com | mailto:leh8767@nate.com | 아니요 |
| GitHub | github.com/eunhye8767 | https://github.com/eunhye8767 | 예 |
| Blog | blog.naver.com/hyunsoul1004 | https://blog.naver.com/hyunsoul1004 | 예 |
| AI | leh87.kr/itt/motion.html | https://leh87.kr/itt/motion.html | 예 |

- HP 링크: tel URI 표준 RFC 3966 기준 국가번호 포함 형식, 표시는 국내 번호 형식

| LISTS title | items | columns |
| --- | --- | --- |
| SKILLS | about.json skills: React, Next.js, TypeScript, Vue, JavaScript, HTML, SCSS | 2 |
| TOOLS | about.json tools: Figma, VS Code, Storybook, Claude | 없음 |

- columns: 768 이상 열 개수, 값이 있을 때만 data-columns 출력

## 스타일
| 대상 | 값 |
| --- | --- |
| about | position relative, 위 안쪽 여백 사진 높이의 절반, 위 여백 v.$main-height editor-layer / 2 * -1 - 사진 높이의 절반은 prefers-reduced-motion: no-preference에서만 적용 |
| content | 배경 $surface white, 위 안쪽 여백 사진 높이의 절반 |
| heading | 글자 크기 mx.fluid 100~386, 최대 너비 1280, position relative |
| name | S-Core Dream 크기 160em 900, 줄 높이 1.2, 자간 0, 색 $main green-light, position absolute, 위 사진 높이 + fn.em(50, 160), 좌우 0, mx.flex 가로 배치, 가로 가운데, 줄바꿈 없음 |
| photo | position relative, 너비 v.$main-width photo, 비율 3:4, 가로 가운데, 모서리 radius l, 위 여백 사진 높이 * -1 |
| title | mx.flex 세로 배치, 가로 가운데, position relative, 위 여백 -132em |
| about-writing | 너비 711em, 높이는 viewBox 비율 |
| me-writing | 너비 341em, 높이는 viewBox 비율, 위 여백 -8em |
| about-writing, me-writing의 text | tvN 즐거운이야기 700, 자간 0, font-kerning none, fill $main gray-100 |
| body | mx.flex 세로 배치, intro와 info 간격 mx.fluid 56~100, 위 여백 mx.fluid 48~111, 아래 여백 mx.fluid 80~142, 최대 폭 v.$main-width content + 좌우 여백 * 2, 좌우 여백 --about-body-padding-x, 가로 가운데 |
| intro | grid, 열 --about-intro-columns, 간격 --about-intro-gap |
| profile | grid, 행 정렬 start, 항목 정렬 --about-intro-align |
| greeting | S-Core Dream 크기 fn.fluid 28~44 400, 줄 높이 1.4, 자간 -0.01em, 색 $main gray-100, 정렬 --about-intro-align |
| greeting-name | 굵기 600 |
| resume | grid, 간격 mx.fluid 8~12, 위 여백 mx.fluid 24~35, 항목 정렬 --about-intro-align |
| resume-link | mx.flex 가로 배치, 세로 가운데, mx.focus-ring |
| resume-text, term, link, item | S-Core Dream 크기 fn.fluid 14~18, 줄 높이 fn.fluid 24~28, 자간 -0.02em, 색 resume-text는 --about-resume-color, 그 외 $main gray-100 |
| resume-text | mx.flex 가로 배치, 세로 가운데, 굵기 600, 아래 테두리 1px --about-resume-color, 글자색과 테두리 색 transition 0.3초 |
| resume 구분 점 | resume-text에 mx.separator-dot, 크기 4, 색 --about-resume-color, 좌우 여백 6, 배경색 transition 0.3초 |
| resume-icon | 크기 14, 왼쪽 여백 6, 색 --about-resume-color, 색 transition 0.3초 |
| description | mx.flex 세로 배치, 문단 간격 14 |
| description-text | S-Core Dream 크기 fn.fluid 14~18 400, 줄 높이 fn.fluid 25~32, 자간 -0.02em, 색 $main gray-100, 정렬 --about-intro-align |
| info | grid, 열 --about-info-columns, 간격 --about-info-gap |
| subtitle | S-Core Dream 크기 fn.fluid 20~26 600, 줄 높이 1.4, 자간 -0.02em, 색 $main gray-100, 아래 여백 mx.fluid 12~16, 정렬 --about-info-align |
| contact | grid, 항목 정렬 --about-info-align |
| contact-item | mx.flex 가로 배치 |
| term | 굵기 600 |
| link | display block, 굵기 400, 정렬 --about-info-align, mx.text-break, mx.focus-ring, 밑줄 두께 1px, 글자와 간격 4, 밑줄 색 --about-link-decoration-color, 밑줄 색 transition 0.3초 |
| list | mx.flex 배치 방식 --about-list-display, 가로 배치, 줄바꿈, 가운데, 열 --about-list-columns, 간격 --about-list-gap |
| item | 굵기 400 |

- em 값: fn.em(값, 386)으로 계산, 386은 $-base heading-size, heading 글자 크기와 같은 비율로 변경
- name 위치: top의 em은 name 자신의 글자 크기 기준이라 사진 높이 + fn.em(50, 160)으로 작성, heading 386px에서 사진 아랫선의 50px 아래
- heading 위치: name이 position absolute라 photo의 음수 위 여백이 heading의 위 여백과 합쳐져 heading 윗선과 이동 전 사진 윗선이 같은 위치
- name 가로 가운데: 글자 폭이 화면 너비보다 넓으면 justify-content center로 좌우에 같은 폭만큼 넘침
- 사진 너비: v.$main-width photo, Hero의 작아진 코드 창과 같은 값 사용
- 사진 높이: $-base photo-height, photo-width * 4 / 3으로 계산, 절반은 photo-overlap, photo-width * 4 / 3 * 0.5로 계산
- --about-layer-height: v.$main-height editor-layer, 기본, mx.tablet, mx.pc 값을 about에 선언, Hero의 --hero-layer-height와 같은 값
- 코드 창과 겹치는 기준: Hero의 editor-layer 고정이 풀리는 위치에서 사진과 작아진 코드 창의 위치와 크기가 같음, 그 전까지 사진이 코드 창을 덮으며 위로 이동
- 멈춘 사진 위 절반의 배경: page의 container 배경 사용
- body 최대 폭: box-sizing border-box에서 내용 폭 1096 유지를 위해 좌우 여백 합산
- resume-link 아래 선: resume-text의 border-bottom, 구분 점 아래까지 이어지고 아이콘 제외
- resume-link 너비: resume의 justify-items로 내용 크기
- resume 기준선: 1024 이상에서 이력서 글자의 기준선을 셋째 소개 문단 첫 줄 글자의 기준선에 맞춤, profile의 align-content start로 grid 행이 intro 행 높이만큼 늘어나지 않게 적용
- CONTACT 링크: display block으로 클릭 영역 높이를 줄 높이와 동일하게 적용
- 링크 마우스 오버: mx.hover-only 사용, 색 전환 0.3초 ease, transition은 속성이 바뀌는 요소에 선언, 바뀌는 색은 CSS 변수로 선언하고 마우스 오버 규칙에서 변수만 변경
- resume-link 마우스 오버: 글자, 구분 점, 아래 선, 화살표 아이콘의 색을 --about-resume-color로 $main gray-100에서 $main blue로 변경
- resume 아이콘 이동: 색 변경과 동시에 @keyframes resume-icon-move로 제자리와 오른쪽 위 3px 사이를 왕복 이동, 한 방향 0.5초, ease, alternate, infinite, 마우스 오버 중 계속 반복
- resume 아이콘 정지: 마우스가 벗어나면 정지하고 제자리로 이동, prefers-reduced-motion: reduce에서는 아이콘 이동 없이 색만 변경
- resume animation 위치: resume-link의 마우스 오버 규칙 안 resume-icon 자식 선택자에 작성
- 아이콘 반복 이동: 사용자가 확정한 동작, WCAG 2.2.2의 5초 제한과 관계없이 마우스 오버 중 계속 반복, 검토에서 위반 항목으로 분류하지 않음
- link 마우스 오버: 평소 밑줄 색 투명, 마우스 오버에서 --about-link-decoration-color로 text-decoration-color만 $main gray-100으로 변경, 글자색 변경 없음
- z-index: 작성하지 않고 마크업 순서로 표시
- CSS 변수 기본값: about에 선언, 화면 규칙, list의 data-columns 규칙, is-shown 규칙, resume-link와 link의 마우스 오버 규칙에서 변수만 변경

화면별 배치
| 대상 | 767 이하 | 768~1023 | 1024 이상 |
| --- | --- | --- | --- |
| body 좌우 여백 | v.$screen-padding-x mobile | v.$screen-padding-x tablet | v.$screen-padding-x pc |
| intro | 한 열, 가운데 정렬, 간격 fn.fluid 32~40 | 767 이하와 동일 | 두 열 minmax(360, 388fr) 708fr, 왼쪽 정렬, 간격 0 |
| description-text | text-wrap balance | text-wrap balance | 일반 줄바꿈 |
| info | 한 열, 가운데 정렬, 간격 fn.fluid 56~100 | 세 열 max-content 1fr auto, 열 간격 fn.fluid 16~48, 왼쪽 정렬 | 세 열 minmax(360, 388fr) 472fr 236fr, 간격 0, 왼쪽 정렬 |
| term | mx.sr-only | 너비 76 | 너비 76 |
| list | flex, 가로 배치, 줄바꿈, 가운데, 줄 사이 간격 0, 항목 사이 간격 16 | grid, 간격 0, 한 열 1fr | 768~1023과 동일 |
| SKILLS list | 767 이하 list와 동일 | data-columns="2"로 같은 너비 두 열 repeat(2, 1fr) | 768~1023과 동일 |

- 화면 구분: mx.mobile-max, mx.tablet, mx.tablet-max, mx.pc
- 1024 이상 첫 번째 열: intro와 info에 같은 값을 사용해 소개 글과 SKILLS의 왼쪽 선이 같은 위치, 최소 너비 360은 1024~1080에서 CONTACT 링크와 SKILLS 사이 간격 유지용
- 정렬 변수: --about-intro-align은 greeting, description-text의 text-align과 profile, resume의 justify-items, --about-info-align은 subtitle, link의 text-align과 contact의 justify-items에 사용

사진, 이름, 글씨 이동: prefers-reduced-motion: no-preference에서만 적용, translate 속성 사용, transition 없음

| 대상 | 세로 이동 |
| --- | --- |
| photo | --about-photo-wait * (120 + 사진 높이의 절반) |
| title | photo와 같은 값, 사진과 About me 글씨의 간격 유지 |
| name | --about-photo-wait * (120 + 사진 높이의 절반 - fn.em(242, 160)) |

- --about-photo-wait: 남은 거리 비율, about에 0 선언, AboutHeading.tsx에서 heading에 지정
- 시작 위치: 사진 윗선은 content 배경 윗선의 120 아래, 이름 아랫선은 사진 아랫선과 같음
- 이동 거리 계산: About.module.scss의 -move 함수 사용

소개 글, 문서 링크, CONTACT, SKILLS, TOOLS 등장: prefers-reduced-motion: no-preference에서만 적용

| 대상 | 표시 전 | is-shown | is-playing의 전환 |
| --- | --- | --- | --- |
| greeting, description | opacity 0 | opacity 1 | 없음 |
| resume | opacity 0, 아래로 24 이동 | opacity 1, 이동 없음 | opacity 0.5초 ease, translate 0.5초 cubic-bezier(0.2, 0.7, 0.2, 1) |
| subtitle, term, detail, item | opacity 0, 아래로 12 이동 | opacity 1, 이동 없음 | opacity 0.4초 ease, translate 0.4초 cubic-bezier(0.2, 0.7, 0.2, 1), 둘 다 지연 --about-item-order * 0.1초 |
| resume, detail의 마우스와 터치 입력 | pointer-events none | pointer-events auto | 없음 |

- --about-step-opacity, --about-step-pointer-events, --about-resume-move, --about-info-move: about에 표시 전 값 선언, is-shown에서 변수만 변경
- subtitle, term, detail, item의 상태: info-group의 is-shown, is-playing을 따름
- 표시 전 pointer-events none: 보이지 않는 링크의 클릭 방지, 키보드 포커스는 유지
- --about-item-order: 묶음 안에서의 등장 순서, AboutInfo.tsx에서 대상마다 style로 지정
- 전환 위치: is-playing에만 선언, 효과 없이 표시하는 경우 전환 없이 표시

## 동작과 접근성
- 시맨틱 태그: section, h2, h3, p, b, dl, ul
- h2 접근성 이름: "About me", span.sr-only로 출력
- 글씨 svg, LEE EUN HYE: aria-hidden="true"로 낭독 제외
- 제목 순서: Hero의 h1 다음 h2, 항목 제목 h3
- 767 이하 CONTACT 항목 이름: dt에 mx.sr-only, 접근성 트리에 유지
- SKILLS, TOOLS 목록: ul에 role="list" 지정
- 새 창 링크: target="_blank", rel="noopener", 링크 안 sr-only "새 창 열림"
- span 사이 공백: 첫 번째 resume-link 접근성 이름 "이력서 경력기술서 새 창 열림" 유지
- 사진 로드: 지연 로드, sizes는 src/constants/image-width.ts의 IMAGE_WIDTH.photo로 계산
- 스크롤 진행값 t: (화면 가운데 * 2 - 배경 경계선) / 화면 가운데, 0~1로 제한
- 배경 경계선: content 배경의 윗선, heading의 화면 위치 + 사진 offsetHeight / 2로 계산
- 화면 가운데: section의 margin-top 계산값 * -1 - 사진 offsetHeight / 2, v.$main-height editor-layer / 2와 같은 값, 주소창이 접힐 때 바뀌는 window.innerHeight는 사용하지 않음
- 남은 거리 비율: 1 - t * t * (3 - 2 * t), --about-photo-wait에 지정, state 미사용
- 글씨 시작: t가 0.95 이상이고 h2가 화면에 1px 이상 보이면 h2에 is-writing 추가, 글씨가 전체 표시될 때까지 유지
- 글씨 전체 표시: me-writing 마지막 path의 animationend 또는 동작 줄이기 설정 시 h2에서 is-writing을 삭제하고 is-written 추가, 이후 설정을 바꿔도 애니메이션 없이 전체 표시 유지
- 계산 시점: 처음 표시할 때, passive scroll 이벤트, resize 이벤트, prefers-reduced-motion 설정 변경, requestAnimationFrame으로 프레임마다 한 번 계산
- 스크롤을 올리면 사진과 이름은 반대로 이동, 횟수 제한 없음
- 글씨 완료: me-writing 마지막 path의 animationend와 h2 아랫선이 화면 위로 지나간 때 중 먼저 일어난 때 onWritten 한 번 실행
- 소개 글 등장 순서: 글씨 완료 후 greeting, 나머지는 화면에서 위에 있는 요소부터, 1024 이상은 description, resume, 1023 이하는 resume, description
- 소개 글 시작 조건: 앞 단계가 끝나고 요소의 윗선이 화면 높이의 70% 위치이거나 그보다 위에 있음, 또는 앞 단계가 끝나고 페이지 맨 아래까지 스크롤됨, motion.ts의 isTriggerReached로 확인
- 건너뛰기 대상: 아직 표시하지 않은 description, resume, SKILLS, TOOLS
- 건너뛰기 범위: 소개 글의 단계 사이, CONTACT, SKILLS, TOOLS 묶음 사이에서만 적용, 소개 글과 묶음은 서로 건너뛰지 않음
- 건너뛰기 조건: 대상의 윗선이 화면 높이의 30% 위치이거나 그보다 위에 있고, 건너뛰게 될 내용 전체의 아랫선과 같거나 더 아래에 있음, motion.ts의 isSkipReached로 확인
- 건너뛰게 될 내용: 진행 중인 내용과, 아직 표시하지 않은 내용 중 대상보다 앞 순서인 내용
- 건너뛰기 동작: 진행 중인 효과를 끝내고 대상보다 앞 순서인 내용을 효과 없이 모두 표시한 뒤 대상의 효과 시작, 조건을 만족하는 대상이 여러 개이면 가장 뒤 순서를 기준으로 처리
- 나란히 있는 내용: 1024 이상의 greeting과 description, description과 resume, 768 이상의 CONTACT, SKILLS, TOOLS는 서로 건너뛰지 않음
- 글씨가 써지는 중의 greeting: 윗선이 화면 높이의 30% 위치이거나 그보다 위에 있으면 시작, 글씨는 계속 써짐
- 화면 위로 완전히 지나간 단계: 효과 없이 표시하고 다음 단계 확인
- 소개 글 확인 시점: 처음 표시할 때, 글씨 완료, 단계 시작과 완료, passive scroll 이벤트, resize 이벤트, requestAnimationFrame으로 프레임마다 한 번 확인
- 소개 글 실행 횟수: 처음 한 번, 표시된 뒤 계속 표시
- 표시 전 resume-link에 포커스: 모든 단계를 효과 없이 표시
- 글자 효과 중 낭독: 원래 문장을 sr-only로 출력하고 보이는 글자에 aria-hidden="true" 적용, 끝나면 둘 다 삭제
- 소개 글 등장 완료: 모든 단계가 표시되고 진행 중인 효과가 없을 때 onFinished 한 번 실행, 효과 없이 모두 표시된 경우 포함
- 묶음 등장 순서: CONTACT, SKILLS, TOOLS 순서 고정
- CONTACT 시작 조건: 소개 글 등장이 완료되고 윗선이 화면 높이의 70% 위치이거나 그보다 위에 있음, 또는 소개 글 등장이 완료되고 페이지 맨 아래까지 스크롤됨, motion.ts의 isTriggerReached로 확인
- 소개 글 등장 완료 전 CONTACT 시작 조건: 윗선이 화면 높이의 40% 위치이거나 그보다 위에 있음, motion.ts의 isEarlyTriggerReached로 확인, 소개 글의 진행 중인 효과와 남은 단계는 중단하지 않고 계속 진행
- SKILLS, TOOLS 시작 조건: 소개 글 등장 완료 여부와 관계없이 앞 묶음이 끝나고 윗선이 화면 높이의 70% 위치이거나 그보다 위에 있음, 또는 앞 묶음이 끝나고 페이지 맨 아래까지 스크롤됨, motion.ts의 isTriggerReached로 확인
- 화면 위로 완전히 지나간 묶음: 효과 없이 표시하고 다음 묶음 확인
- 묶음 확인 시점: 처음 표시할 때, 소개 글 등장 완료, 묶음 시작과 완료, passive scroll 이벤트, resize 이벤트, requestAnimationFrame으로 프레임마다 한 번 확인
- 묶음 실행 횟수: 처음 한 번, 표시된 뒤 계속 표시
- CONTACT 등장이 끝나기 전 CONTACT 링크에 포커스: 진행 중인 전환을 취소하고 세 묶음을 모두 표시
- 정리: 컴포넌트 해제 시 scroll, resize, animationend, prefers-reduced-motion change 이벤트 해제, ResizeObserver disconnect, requestAnimationFrame 취소, 효과용 요소 삭제, 원래 글자 복원
- 동작 줄이기: prefers-reduced-motion: reduce에서 사진과 이름 이동 없음, 글씨, 소개 글, CONTACT, SKILLS, TOOLS는 처음부터 전체 표시, --about-photo-wait는 0 유지, h2에 is-written 추가
- 소개 글 효과 중 동작 줄이기로 변경: 효과용 요소를 삭제해 원래 글자로 복원하고 resume의 진행 중인 전환을 취소한 뒤 모든 단계 표시
- 묶음 효과 중 동작 줄이기로 변경: 진행 중인 전환을 취소하고 세 묶음을 모두 표시
- 전환 취소: motion.ts의 cancelTransitions, getAnimations의 subtree 옵션으로 찾은 CSSTransition만 cancel 실행, WebKit 16.4는 is-playing을 삭제해도 시작된 전환이 계속되기 때문에 적용

## 글씨 애니메이션
- svg 구조: mask 안 path의 stroke가 text를 드러냄, path id는 write-about-1~10, write-me-1~4
- 적용 조건: prefers-reduced-motion: no-preference에서만 적용, 시작 전에는 글씨 숨김
- 대상 지정: about-writing, me-writing 하위의 path:nth-of-type, id는 CSS Modules에서 이름이 바뀌어 선택자로 사용하지 않음
- path 길이 L: about-writing은 $-base about-length, me-writing은 path 규칙을 출력하는 @each에 path 순서대로 작성, svg 좌표 기준 값이라 fn.rem, fn.em 변환 없음
- stroke-dasharray: L, L + 1, 간격이 path 길이와 같으면 WebKit 16.4의 숨김 상태에서 write-about-3 끝에 둥근 점이 남음
- stroke-dashoffset: L에서 0으로 변경, @keyframes about-writing-draw, linear, both, 한 번 재생
- 숨김 선언: stroke-dasharray, stroke-dashoffset은 title에 is-written이 없을 때만 적용
- animation 선언: title의 is-writing 하위 규칙
- 재생 시간: L / 3600초, 최소 0.1초, 소수점 둘째 자리까지, -time 함수로 계산
- 재생 지연: 앞 path의 지연 + 앞 path의 재생 시간 + 0.04초, me-writing 첫 path는 0.1초 추가, -delay 함수로 계산
- 전체 시간: About, me 순서로 2.83초

| 글씨 | path | L | 재생 시간 | 재생 지연 |
| --- | --- | --- | --- | --- |
| about-writing | 1 | 524 | 0.15초 | 0초 |
| about-writing | 2 | 498 | 0.14초 | 0.19초 |
| about-writing | 3 | 184 | 0.1초 | 0.37초 |
| about-writing | 4 | 532 | 0.15초 | 0.51초 |
| about-writing | 5 | 616 | 0.17초 | 0.7초 |
| about-writing | 6 | 792 | 0.22초 | 0.91초 |
| about-writing | 7 | 586 | 0.16초 | 1.17초 |
| about-writing | 8 | 316 | 0.1초 | 1.37초 |
| about-writing | 9 | 488 | 0.14초 | 1.51초 |
| about-writing | 10 | 328 | 0.1초 | 1.69초 |
| me-writing | 1 | 402 | 0.11초 | 1.93초 |
| me-writing | 2 | 716 | 0.2초 | 2.08초 |
| me-writing | 3 | 710 | 0.2초 | 2.32초 |
| me-writing | 4 | 960 | 0.27초 | 2.56초 |

## 소개 글 애니메이션
| 대상 | 동시에 나오는 중인 글자 수 | 글자 변경 간격 | 전체 시간 | 단계 완료 |
| --- | --- | --- | --- | --- |
| greeting | 1 | 40ms | 글자 수 * 0.13초, 현재 문구 1.69초 | 시간 종료 |
| description | 전체에서 4 | 30ms | 2.5초 | 시간 종료 |
| resume | 없음 | 없음 | 0.5초 | resume 자신의 opacity transitionend |

| 글자 상태 | 표시 |
| --- | --- |
| 나온 글자 | 원래 글자 |
| 나오는 중인 글자 | 변경 간격마다 아래 표의 글자로 변경, 차례가 지나면 원래 글자로 고정 |
| 아직 안 나온 글자 | visibility hidden, 자리 유지 |

| 나오는 중인 글자 | 표시 |
| --- | --- |
| 한글 | ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ 중 무작위 한 글자 |
| 영문 | 같은 단어의 남은 글자끼리 순서 변경, 대소문자 유지 |
| 숫자, 공백, 문장 부호 | 원래 글자 |

- 나온 글자 수: 전체 글자 수 * 지난 시간 / 전체 시간, 소수점 버림, description은 세 문단을 하나로 이어진 글로 계산
- description 순서: 첫 문단 첫 글자부터 마지막 문단 끝 글자까지, 앞 문단의 글자가 모두 나온 뒤 다음 문단의 글자 표시
- 글자 변경: requestAnimationFrame 사용, state 미사용
- 효과용 요소: 효과를 시작할 때 텍스트 노드 값을 비우고 그 앞에 줄마다 span 추가, span 안에 보이는 글자와 가려진 글자를 나눠 출력
- 위치 고정: 줄마다 span에 display: inline-block, 효과 전 줄 너비, text-align: left, white-space: nowrap 지정, 영문 순서에 따라 글자 폭이 달라져도 줄바꿈과 가운데 정렬 위치 유지
- 효과 종료: 효과용 요소를 삭제하고 텍스트 노드 값을 원래 글자로 복원, React가 만든 노드는 삭제하거나 교체하지 않음
- 글자 효과 중 너비 변경: ResizeObserver로 intro의 offsetWidth가 효과를 시작할 때와 다르면 효과를 종료하고 다음 단계로 진행, 높이만 바뀌면 효과 유지
- useLayoutEffect: 첫 화면에 원래 글자가 표시되기 전에 효과용 요소 추가

## CONTACT, SKILLS, TOOLS 애니메이션
| 묶음 | 항목 수, 제목 포함 | 전체 시간 |
| --- | --- | --- |
| CONTACT | 11 | 1.4초 |
| SKILLS | 8 | 1.1초 |
| TOOLS | 5 | 0.8초 |

| 묶음 | 항목 순서, 제목이 0번 |
| --- | --- |
| CONTACT | 제목, about.json contacts 배열 순서로 이름과 내용 |
| SKILLS | 제목, about.json skills 배열 순서, 768 이상은 왼쪽에서 오른쪽, 다음 줄 순서로 표시 |
| TOOLS | 제목, about.json tools 배열 순서 |

- 순서 번호: 배열 index로 계산, CONTACT 이름은 index * 2 + 1, 내용은 index * 2 + 2, item은 index + 1
- 전체 시간: 마지막 항목 순서 * 0.1초 + 0.4초
- 묶음 완료: 묶음의 마지막 항목 자신의 opacity transitionend

## 스토리
- title "Components/About", layout fullscreen
- meta의 decorators로 About.stories.module.scss의 container 안에 출력, container 배경 $main gray-90, 메인 페이지 container 배경과 같은 값
- container 위 안쪽 여백: v.$main-height editor-layer / 2 + 사진 높이의 절반, prefers-reduced-motion: no-preference에서만 적용, 사진 윗선이 화면 맨 위에 위치

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
