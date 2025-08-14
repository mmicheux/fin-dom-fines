module.exports = {
  root: true,
  // This tells ESLint to load the config from the package `eslint-config-custom`
  extends: ['prettier'],
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    // Add custom ESLint rules here
  },
  overrides: [
    {
      files: ['frontend/**/*.js', 'frontend/**/*.ts', 'frontend/**/*.svelte'],
      parser: 'svelte-eslint-parser',
      parserOptions: {
        parser: '@typescript-eslint/parser',
        extraFileExtensions: ['.svelte'],
        sourceType: 'module',
      },
      extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:svelte/recommended',
        'prettier',
      ],
      plugins: ['@typescript-eslint'],
      rules: {
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': [
          'error',
          {
            'argsIgnorePattern': '^_|',
            'varsIgnorePattern': '^_|',
            'caughtErrorsIgnorePattern': '^_|',
          },
        ],
      },
    },
    {
      files: ['backend/**/*.js', 'backend/**/*.ts'],
      extends: ['eslint:recommended'],
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
      },
      env: {
        node: true,
      },
      rules: {
        'no-console': 'warn',
      },
    },
  ],
};
