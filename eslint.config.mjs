import js from '@eslint/js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default tseslint.config(
  { ignores: ['**/**/dist', 'build', '**/node_modules/*'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        project: true, // 或指定 './tsconfig.json'
        tsconfigRootDir: __dirname,
      },
    },
  },
  // 此插件附带了一个 eslint-plugin-prettier/recommended 配置，可一次性设置 eslint-plugin-prettier 和 eslint-config-prettier
  eslintPluginPrettierRecommended
);
