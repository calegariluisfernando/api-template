import { Request, Response } from 'express';
import HealthService from '@app/Services/HealthService';
import { HttpStatus } from '@app/Support/HttpStatus';

export default class HealthController {
  public constructor(private readonly healthService: HealthService = new HealthService()) {}

  public async show(req: Request, res: Response): Promise<void> {
    const report = await this.healthService.check();
    res
      .status(report.status === 'ok' ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR)
      .json(report);
  }
}
