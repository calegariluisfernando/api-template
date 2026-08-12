import { describe, expect, it, vi } from 'vitest';
import HealthService from '@app/Services/HealthService';
import HealthRepository from '@app/Repositories/HealthRepository';

describe('HealthService', () => {
  it('reporta ok quando o banco responde', async () => {
    const repository = { ping: vi.fn().mockResolvedValue(true) } as unknown as HealthRepository;
    const report = await new HealthService(repository).check();

    expect(report.status).toBe('ok');
    expect(report.database).toBe('ok');
  });

  it('reporta degraded quando o banco falha', async () => {
    const repository = {
      ping: vi.fn().mockRejectedValue(new Error('down')),
    } as unknown as HealthRepository;
    const report = await new HealthService(repository).check();

    expect(report.status).toBe('degraded');
    expect(report.database).toBe('unavailable');
  });
});
