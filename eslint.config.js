const reactNative = require('@react-native/eslint-config/flat')

module.exports = [
  { ignores: ['lib/', '**/.*'] },
  ...reactNative,
  {
    rules: {
      semi: 'off',
      '@typescript-eslint/no-shadow': 'off',
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
    },
  },
]
