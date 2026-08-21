import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/domain/**'],
      reporter: ['text', 'lcov'],
      // PRD KPI: ドメイン層(役判定・ポット分配を含む)は分岐カバレッジ 90% 以上。
      // 閾値を下げる変更は PRD の改訂とセットで行うこと(development-guidelines.md)。
      thresholds: {
        branches: 90,
        lines: 90,
        functions: 90,
        statements: 90,
      },
    },
  },
});
