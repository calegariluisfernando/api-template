import { Express, Router } from 'express';
import HealthRouter from '@routes/modules/health';

export default class V1Router {
  public register(app: Express): void {
    const router = Router();

    new HealthRouter().register(router);

    app.use('/v1', router);
  }
}
