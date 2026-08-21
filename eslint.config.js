import eslint from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

// レイヤー間依存の正本は docs/baseline/architecture.md「アーキテクチャパターン」。
// ここでの import 制限はそれを機械的に強制する装置であり、
// 緩める変更は architecture.md の改訂とセットで行うこと。
export default tseslint.config(
  {
    ignores: ['dist/', 'coverage/', 'node_modules/', '.claude/', 'docs/', '.steering/'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    // 外部送信ゼロ(architecture.md「セキュリティアーキテクチャ」)を機械的に強制する。
    // drei の Environment/Text 等は既定で外部 CDN を叩くため、import 側でも注意すること。
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: '外部送信ゼロ(architecture.md)。ネットワークアクセスは禁止' },
        { name: 'XMLHttpRequest', message: '外部送信ゼロ(architecture.md)。ネットワークアクセスは禁止' },
        { name: 'WebSocket', message: '外部送信ゼロ(architecture.md)。ネットワークアクセスは禁止' },
        { name: 'EventSource', message: '外部送信ゼロ(architecture.md)。ネットワークアクセスは禁止' },
      ],
    },
  },
  {
    // ドメイン層: 純粋 TypeScript。UI/3D/状態管理ライブラリと他レイヤーへの依存を禁止
    files: ['src/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['react', 'react-dom', 'react-dom/*', 'react/*'],
              message: 'domain 層は React に依存してはならない(architecture.md)',
            },
            {
              group: ['three', 'three/*', '@react-three/*'],
              message: 'domain 層は Three.js に依存してはならない(architecture.md)',
            },
            {
              group: ['zustand', 'zustand/*'],
              message: 'domain 層は状態管理ライブラリに依存してはならない(architecture.md)',
            },
            {
              group: ['**/store/**', '**/scene/**', '**/ui/**'],
              message: 'domain 層は他レイヤーへ依存してはならない(architecture.md)',
            },
          ],
        },
      ],
    },
  },
  {
    // 状態層: React / Three.js への依存を禁止(ドメインと zustand のみ)
    files: ['src/store/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['react', 'react-dom', 'react-dom/*', 'react/*', 'three', 'three/*', '@react-three/*'],
              message: 'store 層は React / Three.js に依存してはならない(architecture.md)',
            },
          ],
        },
      ],
    },
  },
  {
    // プレゼンテーション層: domain の直接 import を禁止(store 経由を強制)。ui と scene は相互参照禁止
    files: ['src/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/domain/**'],
              message: 'ui 層は domain を直接 import せず store 経由で扱う(architecture.md)',
            },
            {
              group: ['**/scene/**'],
              message: 'ui 層と scene 層は相互に import しない(architecture.md)',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/scene/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/domain/**'],
              message: 'scene 層は domain を直接 import せず store 経由で扱う(architecture.md)',
            },
            {
              group: ['**/ui/**'],
              message: 'scene 層と ui 層は相互に import しない(architecture.md)',
            },
          ],
        },
      ],
    },
  },
);
