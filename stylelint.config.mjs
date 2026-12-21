/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],

  plugins: ['stylelint-order'],

  rules: {
    // 블록 내부 순서: @include → @extend → 선언 → 중첩 규칙 → @media
    'order/order': [
      { type: 'at-rule', name: 'include' },
      { type: 'at-rule', name: 'extend', hasBlock: false },
      'declarations',
      'rules',
      { type: 'at-rule', name: 'media' },
    ],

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
