/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'max-nesting-depth': 3,
    'color-no-invalid-hex': true,
  },
};
