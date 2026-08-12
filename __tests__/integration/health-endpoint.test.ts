import { describe, expect, it } from 'vitest';
import app from '@/app';

// Exemplo de teste de integração HTTP: sobe o app em porta efêmera e bate no endpoint real.
describe('GET /v1/health', () => {
  it('responde com o relatório de saúde', async () => {
    const server = app.listen(0);
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;

    try {
      const response = await fetch(`http://127.0.0.1:${port}/v1/health`);
      const body = (await response.json()) as { status: string; database: string };

      expect([200, 500]).toContain(response.status);
      expect(['ok', 'degraded']).toContain(body.status);
    } finally {
      server.close();
    }
  });
});
