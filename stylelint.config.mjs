/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],

  plugins: ['stylelint-order'],

  rules: {
    // 블록 내부 순서: @include → @extend → 선언 → 중첩 규칙 → @media → 블록이 있는 @include
    'order/order': [
      { type: 'at-rule', name: 'include', hasBlock: false },
      { type: 'at-rule', name: 'extend', hasBlock: false },
      'declarations',
      'rules',
      { type: 'at-rule', name: 'media' },
      // 미디어 쿼리 mixin이 기본 값보다 앞에 정렬되는 문제 방지
      { type: 'at-rule', name: 'include', hasBlock: true },
    ],

    // 저장 시 max-height → height <= 변환 방지
    'media-feature-range-notation': null,

    'selector-class-pattern': null,
    'selector-id-pattern': null,
    'no-descending-specificity': null,

    // CSS Modules의 :global · :local 오탐 방지
    'selector-pseudo-class-no-unknown': [
      true,
      { ignorePseudoClasses: ['global', 'local'] },
    ],

    // 줄바꿈된 변수 선언 오탐 방지
    'scss/dollar-variable-colon-space-after': null,
  },

  ignoreFiles: ['**/node_modules/**', '.next/**', 'public/**'],
};

export default config;
