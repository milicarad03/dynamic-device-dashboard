import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: [
      'src/performance/**/*.performance.test.tsx',
    ],
    fileParallelism: false,
    testTimeout: 120_000,
  },
});
