# 최우선 기준
- 공식 문서가 1순위. Next.js는 `node_modules/next/dist/docs/`, React·Storybook·Sass는 각 공식 문서, HTML·CSS는 W3C·WHATWG 명세와 MDN 기준.
- 아래 규칙과 공식 권장이 다르면 공식 권장을 따르고 이유를 알림.
- 확인하지 않은 내용은 단정하지 않고, 근거 문서 링크를 함께 제시.

# 코드 작성/배포 공통 검토 기준
1. 하드코딩/매직넘버 절대 금지 (데이터 기반 설계).
2. 시맨틱 태그 우선 사용, 웹 접근성 WCAG 2.2 AA 준수 필수.
   - aria는 시맨틱 태그로 해결되지 않을 때만 사용.
   - label 연결, 키보드 동작, 포커스 제어 필수.
   - 스토리북 addon-a11y 위반 0건 확인.
3. init/destroy 구조로 재실행·중복 바인딩 방지, 이벤트/타이머 해제 누락 금지.
   - `useEffect` 정리 함수로 처리.
4. DOM/데이터 없음 등 예외 상황 방어 필수.
5. 과설계 금지 (1회성 로직에 억지 추상화 금지) / 기존 코드 파급 범위 최소화.
6. 최소 지원 브라우저 호환 필수.
7. 콘솔 에러·미사용 변수·불필요 주석 제거, 프로젝트 네이밍/커밋 컨벤션 준수.
   - CSS 변수 이름: README "11. 코딩 컨벤션"의 CSS 변수 이름 규칙 준수
   - 스토리 작성 시 README Storybook 스토리 작성 기준 준수
8. JSDoc은 간소화, Why는 코드 바로 위 // 한 줄 주석 (개행 없이 바로 붙여쓰기).
   문장형 설명이 아니라 핵심 키워드 위주로 짧고 간결하게 — 인수인계/유지보수용.
9. 바닐라 JS 우선, 제이쿼리 지양. React/Vue/HTML/CSS/JS 모두 각 기술의 공식 명세(spec) 기준 준수.
   - 라이브러리 추가 전에 Next.js, React, 브라우저 기본 기능 우선 검토.
10. 함수 선언 규칙 (바닐라 JS/React/Vue 공통):
    - 일반 함수, 최상위 로직 함수, React 컴포넌트 → 선언식 `function fn() {}`.
    - 이벤트 핸들러, 콜백, useEffect/setup 내부 지역 함수 → 화살표 표현식 `const fn = () => {}`.
    - 표현식은 호이스팅 안 되므로(TDZ), 호출 시점보다 반드시 위에 정의.
11. 기능 단위로 분리(세분화)하여 유지보수 용이하게 작성 — 하나의 함수/모듈은 하나의 역할만 담당.
12. 클래스명/data-* 속성 사용 기준:
    - 바닐라 JS: 로직 판단은 data-* 속성을 dataset으로 읽어서 수행, 클래스는 스타일 반영 결과로만 사용.
    - React/Vue: 로직 판단은 state/props/ref 직접 참조로 수행, DOM의 클래스/data-*를 다시 읽어 로직을 판단하는 건 지양.
      data-*가 필요한 경우는 CSS 어트리뷰트 셀렉터 또는 테스트 훅(data-testid) 용도로 한정.
    - 단, is-active/is-selected/is-opened 등 상태 반영 클래스는 허용(state→class 단방향, 역참조 금지).
13. 반복 사용되는 셀렉터 문자열은 SELECTOR 상수 객체(Object.freeze)로 통합 관리.
    - DOM 직접 조회 시에만 적용. React 요소 참조는 `ref` 사용.
14. SCSS: 불필요한 중첩 depth 지양 — loop(@each)/map/mixin 등 적절한 문법으로 단순화·단일화.
    같은 블록의 실제 BEM element/modifier 관계(&__b, &--a)만 & 중첩 사용,
    연관 없는 별개 블록(.aa-bb, .aa-cc 등)은 중첩시키지 말고 최상위 셀렉터로 분리 작성.
    - 불러오기는 아래 이름으로 통일. `as *` 금지.
      - mixin: `@use 'abstracts/mixins' as mx;`
      - 변수: `@use 'abstracts/variables' as v;`
      - 함수: `@use 'abstracts/functions' as fn;`
      - 타이포: `@use 'base/typography' as typo;`
      - 컬러: `@use 'base/color' as color;`
    - flex 레이아웃은 `mx.flex` 사용. `display: flex` 직접 작성 금지.
    - `inline-flex` 사용 금지.
    - 같은 값 중복 작성 금지. 너비 · 높이가 같으면 `mx.size(fn.rem(48))` 사용.
    - 새 스타일 작성 전 `_mixins.scss`에 같은 역할의 mixin 유무 확인.
    - 셀렉터는 README "11. 코딩 컨벤션"의 옵션, 상태 표시 기준 준수. `:where()` 금지.
    - 한 컴포넌트에서만 쓰는 스타일은 mixin 없이 해당 `.module.scss`에 작성.
    - SCSS 주석 작성 금지, 필요하다고 판단되면 작성하지 말고 완료 보고에 내용과 이유를 적어 사용자 확인
    - 직접 작성하는 선언은 시안에 있는 값이라도 초기값이나 상속값과 같은 선언, 어떤 배치와 글자 길이에서도 결과가 같은 선언 작성 금지
    - 단축 속성은 하위 속성 초기값이 함께 지정된다는 이유로 개별 속성으로 나누지 않음
    - 배경은 background, 테두리는 border, text-decoration, list-style은 단축 속성 사용
    - border: none은 reset layer의 초기화 규칙에서만 사용
    - flex: none 사용 금지, flex 항목이 줄어들지 않게 할 때는 flex-shrink: 0
    - !important는 항상 적용되어야 하는 sr-only, hidden 규칙에서만 사용, 그 외 필요하다고 판단되면 작성하지 말고 완료 보고에 내용과 이유를 적어 사용자 확인
    - 부모나 자기 display 조건 때문에 효과 없는 선언 작성 금지
    - 해당 결과를 만드는 속성 대신 다른 속성으로 결과만 맞추는 선언 금지
    - mixin 출력은 mixin 정의대로 유지
    - 시안의 초기값과 효과 없는 값은 문서 시안 값 기록과 시안 값 다름 기록에서 제외
    - 작성 후 완료 보고 전 바뀐 SCSS 전체를 위 기준으로 확인, 결과는 완료 보고에 기록
    - 문구 사이 구분 점은 가운뎃점 글자 대신 구분 점 mixin의 가상 요소로 출력, 구분 점이나 장식용 빈 요소 추가 금지
    - 요소 사이 간격은 부모 gap 단축 속성으로 지정, row-gap, column-gap 사용 금지, 한 요소만 간격이 다르면 해당 요소에 margin 추가
    - 상태 규칙에서 별도 색을 지정한 자식 요소의 transition은 해당 상태 규칙의 자식 선택자 안에 선언
    - 줄바꿈 기본값은 global.scss html 규칙의 word-break: keep-all, overflow-wrap: break-word, 띄어쓰기 없는 긴 문자열이 들어가는 영역은 mx.text-break 적용
    - <a>로 출력되는 요소의 링크 셀렉터는 :any-link 사용, :is(a) 금지
15. W3C 표준 검사 오류 0건.
    - HTML은 Nu Html Checker, CSS는 W3C CSS Validator 기준.
    - 온라인 검사기를 쓸 수 없으면 같은 검사기를 로컬에서 실행.

# 코드 리뷰 요청 시
- 1~15번 기준 self-check 결과를 먼저 나열하고 2번, 6번, 9번, 12번, 13번, 15번 위주로 검토.
- HTML 마크업 / JS / SCSS는 W3C 표준 기준으로 검토.

# 답변 원칙
- 답변 전 위 기준 Self-check.
- 답변은 한국어.
- 서론/결론/인사말 생략, 코드 수정안 + Why 위주로 간결히 답변.
- 위반 시 스스로 지적 후 올바르게 재출력.
