import { defineConfig } from 'vitest/config';
import { aliases } from './vitest.shared';

// Unitários: rápidos, sem PostgreSQL/RabbitMQ — é o que o CI executa por padrão.
export default defineConfig({
  resolve: { alias: aliases },
  test: {
    include: ['__tests__/unit/**/*.test.ts'],
    environment: 'node',
  },
});
