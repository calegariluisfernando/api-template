import HealthRepository from '@app/Repositories/HealthRepository';

export interface HealthReport {
  status: 'ok' | 'degraded';
  uptimeSeconds: number;
  database: 'ok' | 'unavailable';
}

export default class HealthService {
  public constructor(
    private readonly healthRepository: HealthRepository = new HealthRepository(),
  ) {}

  public async check(): Promise<HealthReport> {
    let database: HealthReport['database'] = 'ok';
    try {
      await this.healthRepository.ping();
    } catch {
      database = 'unavailable';
    }

    return {
      status: database === 'ok' ? 'ok' : 'degraded',
      uptimeSeconds: Math.round(process.uptime()),
      database,
    };
  }
}
