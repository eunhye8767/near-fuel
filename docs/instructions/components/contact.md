# Contact

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html 제안 폼 영역, 768은 form-tablet.html, 390은 form-mobile.html
- 파일: src/components/main/contact/Contact.tsx, ContactToast.tsx, validate.ts, availability.ts, Contact.module.scss, ContactToast.module.scss, Contact.stories.tsx
- 데이터: src/data/contact.json, 안내에 표시할 이메일
- 서버 파일: src/app/api/contact/route.ts
- 전송 상태 관리: src/components/QueryProvider.tsx의 QueryClient, layout.tsx의 children과 스토리북 전역 decorator에 적용
- layer: components
- 범위: 입력값 관리, 입력 검사, 글자 수, 제안 보내기 버튼 활성화, 메일 전송, 보내는 중 표시, 토스트, 하루 전송 한도 초과 안내
- 시안의 입력값, 체크된 동의, 충족된 입력 조건: 상태 예시, 출력하지 않음

## props
- 없음

## 구조
```
section#contact.contact aria-labelledby="contact-title"
├ h2#contact-title.sr-only 제안 보내기
└ div.body
  └ form.form method="post" noValidate, 보낼 수 없으면 is-unavailable
    ├ div.identity
    │ ├ label.sr-only 이름
    │ ├ input.input type="text" name="name" required
    │ ├ label.sr-only 이메일
    │ └ input.input type="email" name="email" required
    ├ div
    │ ├ label.sr-only 제안 내용
    │ ├ div.message-box
    │ │ └ textarea.message-input name="message" required
    │ └ div.message-info
    │   ├ label.agree
    │   │ ├ span.agree-box
    │   │ │ ├ input.agree-input type="checkbox" name="agree" required
    │   │ │ └ SvgIcon.agree-icon check-line
    │   │ └ span.agree-text 답장용 이름·이메일 수집 동의 (3개월)
    │   └ p.count 0/200, 앞에 span.sr-only 입력한 글자 수
    ├ button.submit type="submit" aria-disabled="true", 제안 보내기
    │ └ span.dots aria-hidden="true", 보내는 중 문구 뒤에 출력
    │   └ span.dot, 3번 반복
    └ ul.rules role="list" aria-label="입력 조건"
      └ li.rule, 4번 반복, 조건을 충족하면 is-valid
        ├ SvgIcon.rule-icon check-line
        ├ span.rule-text
        └ span.sr-only 충족됨, 충족 안 됨
```

보낼 수 없는 상태, ul.rules 대신 출력
```
p.notice
├ span.notice-text 오늘은 더 이상 보낼 수 없습니다.
└ span.notice-text
  ├ a.notice-link href="mailto:이메일", contact.json의 이메일
  └ 으로 보내주세요.
```

ContactToast, document.body에 출력
```
div role="status"
├ span.sr-only 보내는 중, 보내는 중에만 출력
└ div.toast, 표시할 때 is-visible, 실패이면 data-type="error"
  ├ span.icon-box, 결과가 있을 때 출력
  │ └ SvgIcon.icon check-line, 실패이면 exclamation-line
  └ p.text 결과 문구, 결과가 있을 때 출력
```
- 마크업 순서: 모든 화면 동일, 화면별로 form의 grid 열만 변경
- label과 입력칸 연결: htmlFor와 id, id는 contact-name, contact-email, contact-message, contact-agree
- 이름, 이메일, 제안 내용 입력칸의 aria-describedby: 해당 li.rule의 id, id는 contact-name-rule, contact-email-rule, contact-message-rule, 보낼 수 없는 상태에서는 미출력
- 이름·이메일의 가운뎃점: 시안 문구 그대로 출력

| 입력칸 | placeholder | 최대 글자 수 | 조건 문구 | 충족 기준 |
| --- | --- | --- | --- | --- |
| 이름 | 이름 | 10 | 이름 2자 이상 | 앞뒤 공백을 뺀 글자 수 2 이상 10 이하 |
| 이메일 | email@ex.com | 254 | 이메일 형식 | 앞뒤 공백을 뺀 값이 @ 앞 형식과 도메인 형식을 모두 충족, 254자 이하 |
| 제안 내용 | 제안 내용 | 200 | 제안 내용 10자 이상 | 앞뒤 공백을 뺀 글자 수 10 이상, 입력한 글자 수 200 이하 |
| 동의 | 없음 | 없음 | 수집 동의 | 선택 |

- 입력 검사: validate.ts의 validateContact가 입력값을 받아 조건별 충족 여부를 반환, 화면과 서버 검사에서 같은 함수 사용
- validate.ts: 서버에서도 실행하므로 브라우저 API와 React 사용 금지
- @ 앞 형식: 영문자, 숫자, 이메일에 허용되는 특수문자 1자 이상, 점은 처음과 끝, 연속 사용 불가
- 도메인 형식: 영문자, 숫자, 하이픈으로 된 63자 이하의 이름을 점으로 연결, 이름의 처음과 끝에 하이픈 사용 불가, xn--으로 시작하는 이름 불가, 마지막 점 뒤는 영문자 2자 이상
- 한글 도메인을 막는 이유: type="email" 입력칸은 Chromium 기반 브라우저가 한글 도메인을 xn-- 형식의 영문으로 바꿔 반환하므로 xn--을 허용하면 test@ㄴ.com 같은 잘못된 주소도 조건을 충족
- 최대 글자 수: maxLength로 제한
- 최소, 최대 글자 수: src/constants/contact.ts의 CONTACT_LENGTH 상수, 입력 검사, 조건 문구, count도 같은 상수 사용
- 이름, 이메일 입력칸 목록: Contact.tsx의 IDENTITY_FIELDS 상수 배열
- 입력 조건 목록: Contact.tsx의 RULES 상수 배열
- 세 입력칸 autoComplete: off, 복사와 붙여넣기 제한 없음
- 점 3개: 진행 상태 표시, 사용자가 확정한 예외로 빈 span 사용, 검토에서 위반 항목으로 분류하지 않음
- 결과별 아이콘과 문구: ContactToast.tsx의 RESULTS 상수

| 결과 | 문구 | 아이콘 |
| --- | --- | --- |
| 성공 | 제안을 보냈습니다 | check-line |
| 실패 | 보내지 못했습니다. 다시 시도해 주세요 | exclamation-line |

- ContactToast 출력 위치: createPortal로 document.body에 출력, next-sections는 position sticky로 쌓임 맥락을 만들어 안에서는 z-index toast가 Gnb보다 위에 표시되지 않음
- ContactToast 출력 시점: 마운트 후 항상 출력

## 스타일
| 대상 | 값 |
| --- | --- |
| contact | 배경 $main gray-90 |
| body | 최대 폭 v.$main-width content + --contact-body-padding-x * 2, 좌우 여백 --contact-body-padding-x, 가로 가운데, 위 여백 mx.fluid 48~60, 아래 여백 mx.fluid 48~70 |
| form | grid, 열 --contact-form-columns, 간격 mx.fluid 16~20 |
| identity | grid, 간격 없음 |
| identity, message-box, message-info | opacity --contact-field-opacity |
| input | 너비 100%, 좌우 안쪽 여백 mx.fluid 16~24, 배경 $main gray-100, 테두리 1px --contact-field-border-color, 위 스크롤 여백 mx.gnb-scroll-margin으로 v.$gnb top + v.$gnb height + 8 |
| 첫 input | 위쪽 모서리만 radius m |
| 둘째 input | 아래쪽 모서리만 radius m, 위 여백 1px * -1로 테두리 겹침 |
| message-box | 높이 --contact-message-height, 안쪽 여백 8, 배경 $main gray-100, 테두리 1px --contact-field-border-color, 모서리 radius m |
| message-input | display block, 너비와 높이 100%, 안쪽 여백 위아래 8, 왼쪽 mx.fluid 8~16, 오른쪽 mx.fluid 8~12, resize none, mx.scrollbar 크기 6, 막대 $main gray-50, 트랙 transparent, $overscroll auto, 위 스크롤 여백 mx.gnb-scroll-margin으로 v.$gnb top + v.$gnb height + 8 |
| input, message-input 글자 | S-Core Dream 크기 fn.fluid 16~18 500, 줄 높이 1.5, 자간 -0.02em, 색 $text white, placeholder 색 $main gray-20, outline none |
| message-info | mx.flex 가로 배치, 세로 가운데, 양 끝 정렬, 간격 8, 위 여백 mx.fluid 12~20 |
| agree | mx.flex 가로 배치, 세로 가운데, 간격 8, cursor --contact-agree-cursor |
| agree-box | grid, 가로 세로 가운데, flex-shrink 0 |
| agree-input, agree-icon | grid-area 1 / 1로 같은 칸에 배치 |
| agree-input | 크기 20, 배경 --contact-agree-bg-color, 모서리 radius xs, cursor --contact-agree-cursor |
| agree-icon | 크기 14, 색 $main gray-100, clip-path --contact-agree-clip-path, clip-path transition 0.3초 |
| agree-text | S-Core Dream 크기 14 500, 줄 높이 24, 자간 -0.02em, 색 $text white |
| count | S-Core Dream 크기 14 500, 줄 높이 24, 자간 -0.02em, 색 $main gray-20, flex-shrink 0, 줄바꿈 없음 |
| submit | mx.flex 가로 배치, 가로 세로 가운데, 간격 6, 높이 --contact-submit-height, 배경 --contact-submit-bg-color, 모서리 radius m, transform scale(--contact-submit-scale), 배경색과 transform transition 0.3초 |
| submit 글자 | S-Core Dream 크기 fn.fluid 16~18 600, 줄 높이 1.4, 자간 -0.02em, 색 --contact-submit-text-color |
| dots | mx.flex 가로 배치, 간격 4 |
| dot | 크기 4, 배경 --contact-submit-text-color, 모서리 radius full, 1.2초 반복 애니메이션, 시작 지연 --contact-dot-delay |
| rules, notice | 최소 높이 44, 안쪽 여백 위아래 12, 좌우 mx.fluid 12~24, 배경 $main gray-80, 모서리 radius m |
| rules | mx.flex 가로 배치, 세로 가운데, 줄바꿈 wrap, 간격 위아래 8, 좌우 fn.fluid 12~24 |
| rule | mx.flex 가로 배치, 세로 가운데, 간격 4 |
| rule-icon | 크기 12, flex-shrink 0, 색 --contact-rule-color |
| rule-text | S-Core Dream 크기 12 500, 줄 높이 1, 자간 -0.02em, 색 --contact-rule-color, 줄바꿈 없음 |
| notice-text, notice-link | S-Core Dream 크기 14 500, 줄 높이 20, 자간 -0.02em |
| notice-text | 색 $text white |
| notice-link | 색 $main green, 밑줄 |
| toast | position fixed, 왼쪽과 오른쪽 16, 아래 fn.fluid 24~48 + fn.safe(bottom), z-index toast 25, mx.flex 가로 배치, 세로 가운데, 간격 fn.fluid 10~12 |
| toast 크기 | 너비 fit-content, 최대 너비 100%에서 좌우 16씩 뺀 값, margin-inline auto, 안쪽 여백 위아래 fn.fluid 14~18, 왼쪽 fn.fluid 16~22, 오른쪽 fn.fluid 20~28 |
| toast 모양 | 배경 $main gray-70, 모서리 radius l, 그림자와 테두리 없음 |
| toast 전환 | opacity, translate, visibility transition 0.3초 cubic-bezier(0.2, 0.8, 0.3, 1) |
| icon-box | 크기 fn.fluid 24~28, 가로 세로 가운데, flex-shrink 0, 배경 --contacttoast-icon-bg-color, 모서리 radius full |
| icon | 크기 fn.fluid 14~16, 색 --contacttoast-icon-color |
| text | S-Core Dream 크기 fn.fluid 14~18 600, 줄 높이 1.4, 자간 -0.02em, 색 $text white |

- toast 최대 너비: WebKit 16.4는 position fixed의 fit-content 너비에서 왼쪽과 오른쪽 값을 빼지 않으므로 지정

상태별 값
| 대상 | 평소 | 변경 |
| --- | --- | --- |
| input, message-box 테두리 | --contact-field-border-color $main gray-40 | input은 :focus, message-box는 :focus-within에서 $main blue, box-shadow inset 0 0 0 1px $main blue 추가 |
| 포커스된 input | - | position relative로 겹친 테두리를 이웃 input 위에 표시, z-index 미사용 |
| agree-input | --contact-agree-bg-color $text white | :checked에서 $main green |
| agree-input 포커스 | - | mx.focus-ring $main blue, offset 2px * -1 |
| agree-icon | --contact-agree-clip-path inset(0 100% 0 0) | agree-input:checked 바로 다음에서 inset(0) |
| submit | --contact-submit-bg-color $main green, --contact-submit-text-color $main gray-100 | 마우스 오버 배경 $main green-bright, 누름 배경 $main green-dark, 1023 이하는 누름에서 --contact-submit-scale 0.96 추가 |
| submit 비활성 | - | aria-disabled="true"이면 mx.disabled에서 배경 $main gray-70, 글자 $main gray-20, 누름 배경과 크기 변경 없음 |
| submit 포커스 | - | mx.focus-ring $main gray-100, offset 6px * -1 |
| submit 보내는 중 | 제안 보내기 | 문구 "보내는 중"과 dots, 비활성 색, 크기 변경 없음 |
| dot 움직임 | 0%, 60%, 100%에서 투명도 0.25와 제자리 | 30%에서 투명도 1과 위로 4, dot마다 0.2초씩 늦게 시작 |
| rule | --contact-rule-color $main gray-30 | is-valid에서 $text white, transition 없음 |
| identity, message-box, message-info | --contact-field-opacity 1 | form의 is-unavailable에서 0.4 |
| agree, agree-input 커서 | --contact-agree-cursor pointer | form의 is-unavailable에서 default |
| input, message-input, agree-input 비활성 | - | mx.disabled에서 opacity 1 |
| submit 보낼 수 없는 상태 | - | disabled 출력, submit 비활성과 같은 색 |
| notice-link 포커스 | - | mx.focus-ring $text white |
| toast | --contacttoast-opacity 0, --contacttoast-offset-y 24, --contacttoast-visibility hidden | is-visible에서 투명도 1, 이동 0, visible |
| icon-box, icon | --contacttoast-icon-bg-color $main green, --contacttoast-icon-color $main gray-100 | data-type="error"에서 배경 $main error-strong, 아이콘 $text white |

- 비활성 입력칸 opacity 1 이유: iOS Safari의 disabled 기본 투명도 0.4가 --contact-field-opacity와 중복 적용되는 것을 방지
- CSS 변수 기본값: contact에 선언, 화면 규칙, form의 is-unavailable 규칙, 포커스 규칙, agree-input의 :checked 규칙과 바로 다음 agree-icon 규칙, submit의 마우스 오버, 누름, 비활성 규칙, rule의 is-valid 규칙에서 변수만 변경
- --contact-dot-delay: dot마다 :nth-child 규칙에서 선언
- ContactToast의 CSS 변수 기본값: toast에 선언, is-visible과 data-type="error" 규칙에서 변수만 변경
- 자동완성 글자색: input, message-input의 :autofill에서 -webkit-text-fill-color $text white
- 자동완성 글자색 이유: autocomplete off를 무시하는 브라우저에서 global.scss의 어두운 글자색이 어두운 배경에 출력되는 것을 방지

화면별 배치
| 대상 | 767 이하 | 768~1023 | 1024 이상 |
| --- | --- | --- | --- |
| body 좌우 여백 | v.$screen-padding-x mobile | v.$screen-padding-x tablet | v.$screen-padding-x pc |
| form 열 | minmax(0, 1fr) | 767 이하와 동일 | minmax(0, 4fr) minmax(0, 4fr) minmax(0, 2fr) |
| identity 높이 | 두 input 높이의 합에서 겹친 1px을 뺀 높이 | 767 이하와 동일 | 146에 맞춰 두 행이 늘어남 |
| input 높이 | fn.fluid 56~72 | 767 이하와 동일 | auto, identity 높이에 맞춰 늘어남 |
| message-box 높이 | fn.fluid 120~140 | 767 이하와 동일 | 102 |
| submit 높이 | fn.fluid 56~64 | 767 이하와 동일 | auto, 첫 행 높이에 맞춰 늘어남 |
| rules, notice | 한 열 | 767 이하와 동일 | grid-column 1 / -1로 세 열 전체 |
| notice 문장 | notice-text display block으로 두 줄 | 767 이하와 동일 | mx.flex 가로 배치, 세로 가운데, 간격 4로 한 줄 |

- 화면 구분: mx.tablet, mx.tablet-max, mx.pc
- 1024 이상 첫 행 높이: message-box 102, message-info 위 여백 20, message-info 24의 합 146

## 동작과 접근성
- 시맨틱 태그: section, h2, form, label, input, textarea, button, ul
- section 접근성 이름: aria-labelledby로 h2 id contact-title 연결
- 입력칸 접근성 이름: label.sr-only와 htmlFor로 연결
- 입력 조건 연결: 입력칸의 aria-describedby로 해당 li.rule 문구를 설명으로 제공
- 입력 조건 목록: ul에 role="list", aria-label="입력 조건"
- 입력값: useImmer로 name, email, message, agree를 한 객체로 관리, 초기값은 빈 문자열과 false
- 입력칸과 동의: value, checked와 onChange를 지정한 제어 컴포넌트
- 충족 여부 낭독: li.rule마다 span.sr-only로 "충족됨" 또는 "충족 안 됨" 출력
- count: 입력한 글자 수/최대 글자 수, 앞에 span.sr-only "입력한 글자 수 "
- 한글 조합 중 count: 브라우저가 조합을 마칠 때 최대 글자 수를 넘은 글자를 제거하므로 조합 중에는 최대 글자 수로 출력
- form noValidate: 브라우저 기본 검사 메시지 미출력
- required: 필수 입력을 보조 기술에 전달하는 용도
- submit 활성화: 보낼 수 있는 상태에서 네 입력 조건을 모두 충족하고 보내는 중이 아니면 aria-disabled 미출력, 조건 미충족이나 보내는 중이면 aria-disabled="true" 출력
- 전송 가능 여부 조회: useQuery로 GET /api/contact를 페이지를 열 때 한 번 요청, 재시도와 다시 조회 없음, 조회 옵션은 availability.ts의 availabilityQuery
- 보낼 수 없는 상태 조건: 조회 결과의 isAvailable이 false이거나 전송 응답이 503
- 조회 중, 조회 실패: 보낼 수 있는 상태로 처리
- 보낼 수 없는 상태: 입력칸 3개, 동의, submit에 disabled 출력, 입력값 유지, 입력 조건 대신 notice 출력
- 보낼 수 없는 상태의 count: 비활성 폼의 일부로 opacity 0.4 유지, 사용자가 확정한 값, 명도 대비 위반 항목으로 분류하지 않음
- 전송 응답 503: 실패 토스트 미표시, notice-link로 포커스 이동
- 안내 이메일: src/data/contact.json의 email 사용, CONTACT_TO_EMAIL 환경 변수 사용 금지
- submit의 aria-disabled: 누른 뒤 비활성으로 바뀌는 버튼은 포커스 유지를 위해 disabled 대신 aria-disabled 사용, 검토에서 위반 항목으로 분류하지 않음
- hydration 전 submit: disabled 출력으로 Enter와 클릭 전송 방지, hydration 후 disabled 미출력, 확인 방법은 Alert.tsx의 isClient와 동일
- hydration 전 입력값: 마운트 시 form의 입력칸과 동의 값을 한 번 읽어 반영
- form method="post": JS 없이 전송될 때 입력값이 주소에 추가되는 것을 방지
- form submit 이벤트: preventDefault로 페이지 새로 고침 방지, 조건을 충족하지 않거나 보내는 중이면 동작 없음
- 전송: useMutation으로 /api/contact에 JSON을 POST로 요청, networkMode always, 재시도 없음, 요청 제한 시간 20초
- networkMode always: 기본값 online은 오프라인에서 요청을 시작하지 않아 보내는 중 상태가 유지됨
- 보내는 중 최소 표시 시간: 성공과 실패 모두 1.5초, 응답이 더 늦으면 응답까지
- 보내는 중 입력: 입력칸 3개는 readOnly, 동의는 변경을 반영하지 않음
- 성공: 입력값과 동의를 초기값으로 변경
- 실패: 입력값과 동의 유지
- 전송 전후 포커스: 누른 버튼 또는 Enter를 누른 입력칸에 유지, 응답이 503이면 notice-link로 이동
- role="status": 보내는 중에는 이전 결과 문구를 제거하고 "보내는 중" 출력, 결과가 나오면 "보내는 중"을 제거하고 결과 문구 출력
- 토스트 표시 시간: 4초, 문구는 사라지는 전환이 끝난 뒤에도 다음 전송 전까지 유지
- 토스트 표시 중 다시 전송: 전환 없이 숨김, 타이머 초기화
- 토스트 타이머: 언마운트 시 해제
- is-valid: 조건을 충족한 li.rule에 출력, 충족하지 않으면 제거
- autoComplete off: 사용자가 확정한 값, WCAG 1.3.5 위반 항목으로 분류하지 않음
- 마우스 오버: mx.hover-only 사용
- prefers-reduced-motion: reduce: agree-icon의 clip-path transition 없음, 1023 이하 submit은 누름에서 색만 변경하고 크기 변경 없음, dot은 움직임 없이 표시, toast는 이동과 전환 없이 표시

## 서버 조회
- GET /api/contact: 오늘 전송 가능 여부를 JSON { isAvailable: boolean }으로 응답
- 사용량 조회: resend의 usage.get(), 제한 시간 5초, https://resend.com/docs/api-reference/usage/retrieve-usage
- 판정: emails.daily의 limit이 숫자이고 used가 limit 이상이면 false, 그 외에는 true
- 실행 시점: connection()으로 빌드 시점 실행 방지, 요청 시점에 실행
- 결과 재사용: 'use cache: remote'와 cacheLife revalidate 60, expire 120, 60초 동안 재사용
- 재사용 시간이 지난 요청: 120초 전에는 이전 결과를 응답하고 새로 조회, 120초 이후에는 새로 조회한 결과를 응답
- use cache: remote를 쓰는 이유: 서버리스 환경에서 use cache의 메모리 저장은 요청 사이에 유지되지 않음
- RESEND_API_KEY 권한: 사용량 조회에 Full access 필요, Sending access이면 조회 실패로 처리

| 경우 | 응답 | isAvailable |
| --- | --- | --- |
| 한도를 모두 사용 | 200 | false |
| 한도가 남음, 한도 없음 | 200 | true |
| 환경 변수 없음, 권한 없음, 조회 실패, 시간 초과 | 200 | true |

## 서버 전송
- POST /api/contact, 입력값 저장 없음
- 본문 확인 순서: Content-Type application/json, JSON 형식, 각 값의 타입, validateContact 순서로 확인
- 입력값 정리: 이름, 이메일, 제안 내용은 앞뒤 공백 제거, 이름의 줄바꿈과 제어 문자는 공백으로 변경
- 메일 전송: resend 사용, 제한 시간 10초, 예외와 반환값의 error를 모두 확인
- 환경 변수: README 7.1의 RESEND_API_KEY, CONTACT_TO_EMAIL

| 메일 | 값 |
| --- | --- |
| from | Portfolio <onboarding@resend.dev> |
| to | CONTACT_TO_EMAIL |
| replyTo | 입력한 이메일 |
| subject | [포트폴리오] {이름}님의 제안 |
| text | 이름, 이메일, 제안 내용을 줄로 구분, HTML 본문 미사용 |

| 경우 | 응답 |
| --- | --- |
| 전송 성공 | 200 |
| 본문 형식 오류, 입력 조건 미충족 | 400 |
| 하루 전송 한도 초과, Resend 오류 daily_quota_exceeded | 503 |
| 환경 변수 없음, 그 외 전송 실패, 시간 초과 | 500 |

- 응답 본문: POST는 모든 경우에 없음
- 서버 로그: GET과 POST 모두 오류 종류만 기록, 이름, 이메일, 제안 내용, 사용한 수, 한도, API 키 기록 금지

## 스토리
- title "Components/Contact", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태, 조회 결과 isAvailable true |
| Unavailable | 하루 전송 한도를 모두 사용한 상태, 조회 결과 isAvailable false |

- 조회 결과: 스토리마다 QueryClient에 미리 지정해 API 요청 없음
