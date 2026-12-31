# Contact

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: docs/design/portfolio-main-design.zip의 portfolio-pc.html 제안 폼 영역, 768은 form-tablet.html, 390은 form-mobile.html
- 파일: src/components/main/contact/Contact.tsx, Contact.module.scss, Contact.stories.tsx
- layer: components
- 범위: 빈 입력칸, 동의 해제, 입력 조건 모두 미충족, 제안 보내기 버튼 비활성의 멈춘 화면, 입력 검사, 글자 수 계산, 버튼 활성화, 메일 전송은 작성하지 않음
- 시안의 입력값, 체크된 동의, 충족된 입력 조건: 상태 예시, 출력하지 않음

## props
- 없음

## 구조
```
section#contact.contact aria-labelledby="contact-title"
├ h2#contact-title.sr-only 제안 보내기
└ div.body
  └ form.form noValidate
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
    │   │ └ span.agree-text 답장용 이름·이메일 수집 동의
    │   └ p.count 200/200, 앞에 span.sr-only 남은 글자 수
    ├ button.submit type="submit" disabled, 제안 보내기
    └ ul.rules role="list" aria-label="입력 조건"
      └ li.rule, 4번 반복
        ├ SvgIcon.rule-icon check-line
        └ span.rule-text
```
- 마크업 순서: 모든 화면 동일, 화면별로 form의 grid 열만 변경
- label과 입력칸 연결: htmlFor와 id, id는 contact-name, contact-email, contact-message, contact-agree
- 이름, 이메일, 제안 내용 입력칸의 aria-describedby: 해당 li.rule의 id, id는 contact-name-rule, contact-email-rule, contact-message-rule
- 이름·이메일의 가운뎃점: 시안 문구 그대로 출력

| 입력칸 | placeholder | 최대 글자 수 | 조건 문구 |
| --- | --- | --- | --- |
| 이름 | 이름 | 10 | 이름 2자 이상 |
| 이메일 | email@ex.com | 254 | 이메일 형식 |
| 제안 내용 | 제안 내용 | 200 | 제안 내용 10자 이상 |

- 동의: 필수, 조건 문구 수집 동의
- 최대 글자 수: maxLength로 제한
- 최소, 최대 글자 수: Contact.tsx의 NAME_MIN_LENGTH, NAME_MAX_LENGTH, EMAIL_MAX_LENGTH, MESSAGE_MIN_LENGTH, MESSAGE_MAX_LENGTH 상수, 조건 문구와 count도 같은 상수 사용
- 이름, 이메일 입력칸 목록: Contact.tsx의 IDENTITY_FIELDS 상수 배열
- 입력 조건 목록: Contact.tsx의 RULES 상수 배열
- 세 입력칸 autoComplete: off, 복사와 붙여넣기 제한 없음

## 스타일
| 대상 | 값 |
| --- | --- |
| contact | 배경 $main gray-90 |
| body | 최대 폭 v.$main-width content + --contact-body-padding-x * 2, 좌우 여백 --contact-body-padding-x, 가로 가운데, 위 여백 mx.fluid 48~60, 아래 여백 mx.fluid 48~70 |
| form | grid, 열 --contact-form-columns, 간격 mx.fluid 16~20 |
| identity | grid, 간격 없음 |
| input | 너비 100%, 좌우 안쪽 여백 mx.fluid 16~24, 배경 $main gray-100, 테두리 1px --contact-field-border-color |
| 첫 input | 위쪽 모서리만 radius m |
| 둘째 input | 아래쪽 모서리만 radius m, 위 여백 1px * -1로 테두리 겹침 |
| message-box | 높이 --contact-message-height, 안쪽 여백 8, 배경 $main gray-100, 테두리 1px --contact-field-border-color, 모서리 radius m |
| message-input | display block, 너비와 높이 100%, 안쪽 여백 위아래 8, 왼쪽 mx.fluid 8~16, 오른쪽 mx.fluid 8~12, resize none, mx.scrollbar 크기 6, 막대 $main gray-50, 트랙 transparent |
| input, message-input 글자 | S-Core Dream 크기 fn.fluid 16~18 500, 줄 높이 1.5, 자간 -0.02em, 색 $text white, placeholder 색 $main gray-20, outline none |
| message-info | mx.flex 가로 배치, 세로 가운데, 양 끝 정렬, 위 여백 mx.fluid 12~20 |
| agree | mx.flex 가로 배치, 세로 가운데, 간격 8, cursor pointer |
| agree-box | grid, 가로 세로 가운데, flex-shrink 0 |
| agree-input, agree-icon | grid-area 1 / 1로 같은 칸에 배치 |
| agree-input | 크기 20, 배경 --contact-agree-bg-color, 모서리 radius xs, cursor pointer |
| agree-icon | 크기 14, 색 $main gray-100, clip-path --contact-agree-clip-path, clip-path transition 0.3초 |
| agree-text | S-Core Dream 크기 14 500, 줄 높이 24, 자간 -0.02em, 색 $text white, 줄바꿈 없음 |
| count | S-Core Dream 크기 14 500, 줄 높이 24, 자간 -0.02em, 색 $main gray-20 |
| submit | 높이 --contact-submit-height, 배경 --contact-submit-bg-color, 모서리 radius m, transform scale(--contact-submit-scale), 배경색과 transform transition 0.3초 |
| submit 글자 | S-Core Dream 크기 fn.fluid 16~18 600, 줄 높이 1.4, 자간 -0.02em, 색 --contact-submit-text-color |
| rules | mx.flex 가로 배치, 세로 가운데, 줄바꿈 wrap, 간격 위아래 8, 좌우 fn.fluid 12~24, 최소 높이 44, 안쪽 여백 위아래 12, 좌우 mx.fluid 12~24, 배경 $main gray-80, 모서리 radius m |
| rule | mx.flex 가로 배치, 세로 가운데, 간격 4 |
| rule-icon | 크기 12, flex-shrink 0, 색 --contact-rule-color |
| rule-text | S-Core Dream 크기 12 500, 줄 높이 1, 자간 -0.02em, 색 --contact-rule-color, 줄바꿈 없음 |

상태별 값
| 대상 | 평소 | 변경 |
| --- | --- | --- |
| input, message-box 테두리 | --contact-field-border-color $main gray-40 | input은 :focus, message-box는 :focus-within에서 $main blue, box-shadow inset 0 0 0 1px $main blue 추가 |
| 포커스된 input | - | position relative로 겹친 테두리를 이웃 input 위에 표시, z-index 미사용 |
| agree-input | --contact-agree-bg-color $text white | :checked에서 $main green |
| agree-input 포커스 | - | mx.focus-ring $main blue, offset 2px * -1 |
| agree-icon | --contact-agree-clip-path inset(0 100% 0 0) | agree-input:checked 바로 다음에서 inset(0) |
| submit | --contact-submit-bg-color $main green, --contact-submit-text-color $main gray-100 | 마우스 오버 배경 $main green-bright, 누름 배경 $main green-dark와 --contact-submit-scale 0.96 |
| submit 비활성 | - | mx.disabled에서 배경 $main gray-70, 글자 $main gray-20, cursor not-allowed |
| submit 포커스 | - | mx.focus-ring $main gray-100, offset 6px * -1 |
| rule | --contact-rule-color $main gray-30 | is-valid에서 $text white, transition 없음 |

- CSS 변수 기본값: contact에 선언, 화면 규칙, 포커스 규칙, agree-input의 :checked 규칙과 바로 다음 agree-icon 규칙, submit의 마우스 오버, 누름, 비활성 규칙, rule의 is-valid 규칙에서 변수만 변경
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
| rules | 한 열 | 767 이하와 동일 | grid-column 1 / -1로 세 열 전체 |

- 화면 구분: mx.tablet, mx.tablet-max, mx.pc
- 1024 이상 첫 행 높이: message-box 102, message-info 위 여백 20, message-info 24의 합 146

## 동작과 접근성
- 시맨틱 태그: section, h2, form, label, input, textarea, button, ul
- section 접근성 이름: aria-labelledby로 h2 id contact-title 연결
- 입력칸 접근성 이름: label.sr-only와 htmlFor로 연결
- 입력 조건 연결: 입력칸의 aria-describedby로 해당 li.rule 문구를 설명으로 제공
- 입력 조건 목록: ul에 role="list", aria-label="입력 조건"
- 남은 글자 수: count 앞 span.sr-only "남은 글자 수 "
- form noValidate: 브라우저 기본 검사 메시지 미출력
- required: 필수 입력을 보조 기술에 전달하는 용도
- submit 활성화: 네 입력 조건을 모두 충족하면 활성화, 활성화 동작은 기능 단계에서 작성
- is-valid: 스타일만 작성, 클래스 출력은 기능 단계에서 Contact.tsx에 작성
- autoComplete off: 사용자가 확정한 값, WCAG 1.3.5 위반 항목으로 분류하지 않음
- 마우스 오버: mx.hover-only 사용
- prefers-reduced-motion: reduce: agree-icon의 clip-path transition 없음, submit은 색만 변경하고 크기 변경 없음

## 스토리
- title "Components/Contact", layout fullscreen

| 스토리 | 내용 |
| --- | --- |
| Default | 기본 상태 |
