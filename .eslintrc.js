// eslint-disable-next-line import/no-commonjs
module.exports = {
  extends: ['algolia', 'algolia/react', 'algolia/typescript'],
  settings: {
    react: { version: require('./packages/web/package.json').dependencies.react },
  },
  rules: {
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-explicit-any': 'off',

    'import/extensions': 'off',
    'import/no-unresolved': 'off',

    'no-shadow': 'off',
    'no-redeclare': 'off',
    'new-cap': 'off',
    'no-console': 'warn',
  },
};
