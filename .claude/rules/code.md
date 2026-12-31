# 최우선 기준
- 공식 문서 1순위, Next.js는 `node_modules/next/dist/docs/`, React, Storybook, Sass는 각 공식 문서, HTML, CSS는 W3C, WHATWG 명세와 MDN 기준
- 아래 규칙과 공식 권장이 다르면 공식 권장을 따르고 이유는 완료 보고에 작성
- 확인하지 않은 내용은 단정하지 않고 근거 문서 링크를 함께 제시

# 코드 작성 공통 검토 기준
1. 하드코딩, 매직넘버 금지, 데이터 기반으로 설계
   - 링크, 소개 글, 목록처럼 내용이 바뀌는 데이터는 src/data의 JSON 파일로 관리
2. 시맨틱 태그 우선 사용, 웹 접근성 WCAG 2.2 AA 준수
   - aria는 시맨틱 태그로 해결되지 않을 때만 사용
   - label 연결, 키보드 동작, 포커스 제어 필수
   - 스토리북 addon-a11y 위반 0건 확인
3. 이벤트, 타이머는 useEffect 정리 함수로 해제, 재실행 시 중복 바인딩 금지
4. 예외 상황 방어 필수, 예: DOM 없음, 데이터 없음
5. 과설계 금지, 1회성 로직에 억지 추상화 금지, 기존 코드 파급 범위 최소화
6. 최소 지원 브라우저 호환 필수
7. 콘솔 에러, 미사용 변수, 불필요 주석 제거, 프로젝트 네이밍, 커밋 컨벤션 준수
   - CSS 변수 이름: component.md의 CSS 변수 이름 기준 준수
   - 스토리 작성: README Storybook 스토리 작성 기준 준수
8. JSDoc은 간소화, 주석은 코드 바로 위 // 한 줄, 빈 줄 없이 붙여 작성
   - TS, TSX 주석 문구는 docs.md의 TS, TSX 코드 주석 기준 준수
9. React, HTML, CSS, JS는 각 기술의 공식 명세 기준 준수, jQuery 지양
   - 라이브러리 추가 전 Next.js, React, 브라우저 기본 기능 우선 검토
10. 함수 선언
    - 일반 함수, 최상위 로직 함수, React 컴포넌트: 선언식 `function fn() {}`
    - 이벤트 핸들러, 콜백, useEffect 내부 지역 함수: 화살표 표현식 `const fn = () => {}`
    - 표현식은 호이스팅되지 않으므로 호출 위치보다 위에 정의
11. 기능 단위로 분리, 하나의 함수, 모듈은 하나의 역할만 담당
12. 클래스명, data-* 속성
    - 로직 판단은 state, props, ref 직접 참조로 수행, DOM의 클래스나 data-*를 다시 읽어 로직 판단 금지
    - data-*는 CSS 속성 셀렉터와 테스트 훅 data-testid 용도로 한정
    - 상태 표시는 state에서 클래스, data-* 출력 방향으로만 반영
13. 반복 사용되는 셀렉터 문자열은 SELECTOR 상수 객체 Object.freeze로 통합 관리
    - DOM 직접 조회 시에만 적용, React 요소 참조는 ref 사용
14. SCSS: 불필요한 중첩 depth 지양, @each, map, mixin으로 단순화, 단일화
    - 컴포넌트의 .module.scss는 요소마다 최상위 셀렉터로 작성하는 것이 기본
    - 같은 파일에 같은 클래스 이름이 있거나 태그를 묶을 때는 Sass 중첩 사용, 예: table 안의 th
    - 요소 중첩은 기본 3단계까지, 4단계부터는 디자인 구조상 필요할 때만 사용, 같은 요소의 옵션, 상태, 가상 클래스, 가상 요소를 나타내는 & 중첩은 단계 수에서 제외
    - 옵션, 상태에 따라 자식 요소 값이 바뀌면 해당 옵션, 상태 규칙에서 CSS 변수만 다시 선언하고 자식은 그 변수를 읽음, 변수로 바꿀 수 없는 값만 상태 규칙 안에 자식 선택자 작성
    - 불러오기는 아래 이름으로 통일, `as *` 금지
      - mixin: `@use 'abstracts/mixins' as mx;`
      - 변수: `@use 'abstracts/variables' as v;`
      - 함수: `@use 'abstracts/functions' as fn;`
      - 타이포: `@use 'base/typography' as typo;`
      - 컬러: `@use 'base/color' as color;`
      - 버튼 공통: `@use 'components/button';`
      - Sass 내장 모듈: 기본 이름 사용, 예: `@use 'sass:map';`, sass:color는 컬러와 이름이 겹쳐 `@use 'sass:color' as sass-color;`
    - flex 레이아웃은 `mx.flex` 사용, `display: flex` 직접 작성 금지
    - `inline-flex` 사용 금지
    - 같은 값 중복 작성 금지, 너비와 높이가 같으면 `mx.size(fn.rem(48))` 사용
    - 음수 값은 양수 값에 * -1로 작성, 예: `fn.rem(16) * -1`
    - 새 스타일 작성 전 `_mixins.scss`에 같은 역할의 mixin 유무 확인
    - 셀렉터는 component.md의 옵션, 상태 표시 기준 준수, `:where()`, `:has()` 금지
    - 셀렉터 쉼표 나열과 `:not()` 인자 목록 금지, 같은 선언을 여러 셀렉터에 적용할 때는 @each나 mixin으로 셀렉터마다 규칙을 나눠 출력
    - 비활성 스타일은 `mx.disabled`로 작성, `&:disabled` 직접 작성 금지
    - 한 컴포넌트에서만 쓰는 스타일은 mixin 없이 해당 `.module.scss`에 작성
    - SCSS 주석은 1행 파일 경로 주석과 묶음 구분 주석 `// ---- 이름 ----`만 작성, 그 외 주석은 필요하다고 판단되면 작성하지 말고 완료 보고에 내용과 이유를 적어 사용자 확인
    - 브라우저 기본값과 같은 값은 시안에 있어도 작성 금지, 예: div의 display: block, opacity: 1
    - 이미 선언한 속성을 상태, 옵션, 추가 클래스 규칙에서 다시 선언해 덮어쓰기 금지, 값이 바뀌는 속성은 CSS 변수로 선언하고 바뀌는 값만 같은 이름의 변수로 다시 선언
    - 단축 속성은 하위 속성 초기값이 함께 지정된다는 이유로 개별 속성으로 나누지 않음
    - 배경은 background, 테두리는 border, text-decoration, list-style은 단축 속성 사용
    - border: none은 reset layer의 초기화 규칙에서만 사용
    - flex: none 사용 금지, flex 항목이 줄어들지 않게 할 때는 flex-shrink: 0
    - !important는 항상 적용되어야 하는 sr-only, hidden, a[x-apple-data-detectors] 규칙에서만 사용, 그 외 필요하다고 판단되면 작성하지 말고 완료 보고에 내용과 이유를 적어 사용자 확인
    - 배치 방향을 나타내는 mx.flex를 제외하고 삭제해도 화면과 동작이 같은 선언 작성 금지, 예: 클릭이 button으로 전달되는 하위 span의 pointer-events: none
    - fn.rem 인자에 소수점 값 금지, 시안 측정값이 소수이면 가장 가까운 정수로 작성
    - 해당 결과를 만드는 속성 대신 다른 속성으로 결과만 맞추는 선언 금지
    - mixin 출력은 mixin 정의대로 유지
    - 작성 후 완료 보고 전 바뀐 SCSS 전체를 위 기준으로 확인, 결과는 완료 보고에 기록
    - 문구 사이 구분 점은 가운뎃점 글자 대신 구분 점 mixin의 가상 요소로 출력, 구분 점이나 장식용 빈 요소 추가 금지
    - 요소 사이 간격은 부모 gap 단축 속성으로 지정, row-gap, column-gap 사용 금지, 한 요소만 간격이 다르면 해당 요소에 margin 추가
    - 줄바꿈 기본값은 global.scss html 규칙의 word-break: keep-all, overflow-wrap: break-word, 띄어쓰기 없는 긴 문자열이 들어가는 영역은 mx.text-break 적용
    - <a>로 출력되는 요소의 링크 셀렉터는 :any-link 사용, :is(a) 금지
    - 화면 너비에 따른 배치 변경은 CSS 미디어쿼리로 작성, JS로 화면 너비를 확인해 컴포넌트를 나누는 방식 금지
    - 화면 너비 구분은 mx.mobile-min, mx.mobile-max, mx.tablet, mx.tablet-max, mx.pc 사용, 해당하는 너비가 없을 때만 mx.mq 사용
    - position absolute, fixed는 기준이 되는 위치값과 함께 작성, 위치값 없이 단독 사용 금지
    - z-index는 _variables.scss의 $z-index 값 사용, 5 단위로 100 미만 값만 추가, 숫자 직접 작성 금지, 컴포넌트 안에서만 쓰는 -1은 예외
    - 새로 정하는 점, 아이콘, 로고의 크기는 짝수로 작성
15. W3C 표준 검사 오류 0건
    - HTML은 Nu Html Checker, CSS는 W3C CSS Validator 기준
    - 온라인 검사기를 쓸 수 없으면 같은 검사기를 로컬에서 실행

# 코드 리뷰 요청 시
- 1~15번 기준 self-check 결과를 먼저 나열하고 2, 6, 9, 12, 13, 15번 위주로 검토
- HTML, JS, SCSS는 W3C 표준 기준으로 검토

# 답변 원칙
- 답변 전 위 기준 self-check
- 답변은 한국어
- 서론, 결론, 인사말 생략, 코드 수정안과 이유 위주로 간결하게 답변
- 위반 시 스스로 지적 후 올바르게 다시 출력