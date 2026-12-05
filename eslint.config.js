/* --------------------
 * modern-yauzl module
 * ESLint config
 * ------------------ */

// Modules
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { importX as importPlugin } from 'eslint-plugin-import-x';
import jestPlugin from 'eslint-plugin-jest';
import nodePlugin from 'eslint-plugin-n';
import stylisticPlugin from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';

// Exports

const config = defineConfig([
  globalIgnores(['dist/**/*']),
  js.configs.recommended,
  importPlugin.flatConfigs.recommended,
  stylisticPlugin.configs.customize({
    indent: 2,
    quotes: 'single',
    semi: true,
    jsx: true,
    braceStyle: '1tbs',
    commaDangle: 'never'
  }),
  {
    files: ['src/**/*.ts'],

    extends: [
      ...tseslint.configs.recommended,
      tseslint.configs.stylisticTypeChecked,
      importPlugin.flatConfigs.typescript
    ],

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: process.cwd()
      }
    },

    plugins: {
      import: importPlugin,
      stylistic: stylisticPlugin
    },

    settings: {
      'import/resolver': {
        typescript: {
          project: './tsconfig.json'
        }
      }
    },

    rules: {
      'import/no-unresolved': 'error',
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  },
  {
    files: ['test/**/*.js'],
    plugins: {
      jest: jestPlugin,
      stylistic: stylisticPlugin
    },
    languageOptions: {
      globals: jestPlugin.environments.globals.globals
    },
    extends: [jestPlugin.configs['flat/recommended']],
    rules: {
      'import-x/no-unresolved': [
        'error',
        { ignore: ['^modern-yauzl$'], commonjs: true }
      ]
    }
  },
  {
    files: ['**/*.js', '**/*.mjs'],
    extends: [nodePlugin.configs['flat/recommended-module']],
    // These rules are redundant to the import-x ones, so they are disabled
    rules: {
      'n/no-missing-import': ['off'],
      'n/no-missing-require': ['off'],
      'n/no-unpublished-import': ['off'],
      'n/no-unpublished-require': ['off'],
      'n/no-extraneous-import': ['off'],
      'n/no-extraneous-require': ['off']
    }
  },
  {
    files: ['**/*.cjs'],
    extends: [nodePlugin.configs['flat/recommended-script']],
    // These rules are redundant to the import-x ones, so they are disabled
    rules: {
      'n/no-missing-import': ['off'],
      'n/no-missing-require': ['off'],
      'n/no-unpublished-import': ['off'],
      'n/no-unpublished-require': ['off'],
      'n/no-extraneous-import': ['off'],
      'n/no-extraneous-require': ['off']
    }
  },
  { files: ['**/*'], rules: { '@typescript-eslint/no-empty-function': 'off' } }
]);

export default defineConfig([
  { ignores: ['dist/**/*', 'test/fixtures/**/*'], extends: [config] }
]);
