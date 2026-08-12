import { defineConfig } from 'vitest/config';
import { aliases } from './vitest.shared';

// `pnpm test` roda TUDO (unit + integration). Use os configs específicos no dia a dia.
export default defineConfig({
  resolve: { alias: aliases },
  test: {
    include: ['__tests__/**/*.test.ts'],
    environment: 'node',
    setupFiles: ['__tests__/integration/setup.ts'],
  },
});
