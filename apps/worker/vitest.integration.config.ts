import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.integration.spec.ts'],
    exclude: configDefaults.exclude,
    fileParallelism: false,
    testTimeout: 20000,
    hookTimeout: 30000,
  },
});
