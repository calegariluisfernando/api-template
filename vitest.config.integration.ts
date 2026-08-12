import { defineConfig } from 'vitest/config';
import { aliases } from './vitest.shared';

// Integração: exigem os serviços reais do docker compose do juris-infra.
export default defineConfig({
  resolve: { alias: aliases },
  test: {
    include: ['__tests__/integration/**/*.test.ts'],
    environment: 'node',
    setupFiles: ['__tests__/integration/setup.ts'],
    // Em série: os testes compartilham o mesmo banco descartável.
    fileParallelism: false,
  },
});
