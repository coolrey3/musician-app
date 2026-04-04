// ESLint 9+ flat config format
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  // Base configuration for all files
  js.configs.recommended,

  // Backend Node.js files (excluding client directory and build artifacts)
  {
    files: ['**/*.js'],
    ignores: [
      'node_modules/**',
      'client/**',
      'public/**',
      'coverage/**',
      '.jest-cache/**',
      '*.config.js',
      'build/**',
      'dist/**',
      '**/*.min.js',
      '**/*bundle*.js',
    ],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
    },
    rules: {
      // Code quality
      'no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'no-console': 'warn',
      'no-debugger': 'error',
      'no-var': 'error',
      'prefer-const': 'warn',

      // Best practices
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-with': 'error',

      // Style
      semi: ['error', 'always'],
      quotes: ['error', 'single', { avoidEscape: true }],
      indent: ['error', 2],
      'comma-dangle': ['error', 'only-multiline'],

      // ES6+
      'arrow-spacing': 'error',
      'prefer-arrow-callback': 'warn',
      'prefer-template': 'warn',
      'template-curly-spacing': 'error',
    },
  },

  // Test files
  {
    files: ['**/*.test.js', '**/*.spec.js', '**/tests/**/*.js'],
    ignores: ['client/**', 'public/**'],
    languageOptions: {
      globals: {
        ...globals.jest,
        ...globals.node,
      },
    },
    rules: {
      'no-console': 'off',
      'no-undef': 'off', // Test globals like describe, it, expect are provided by Jest
    },
  },

  // Config files
  {
    files: ['*.config.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'no-console': 'off',
    },
  },
];
