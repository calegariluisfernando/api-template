import { Router } from 'express';
import HealthController from '@app/Http/Controllers/HealthController';

export default class HealthRouter {
  public register(router: Router): void {
    const controller = new HealthController();
    router.get('/health', (req, res, next) => {
      controller.show(req, res).catch(next);
    });
  }
}
