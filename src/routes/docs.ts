import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Express } from 'express';
import { load } from 'js-yaml';
import swaggerUi from 'swagger-ui-express';

export default class DocsRouter {
  public register(app: Express): void {
    const spec = load(readFileSync(join(__dirname, '../docs/openapi.yaml'), 'utf8')) as object;
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
  }
}
