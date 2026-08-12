import { Express } from 'express';
import V1Router from '@routes/v1';
import DocsRouter from '@routes/docs';

export default class RouteServiceProvider {
  public boot(app: Express): void {
    new V1Router().register(app);
    new DocsRouter().register(app);
  }
}
