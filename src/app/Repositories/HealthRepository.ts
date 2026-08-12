import { sql } from 'drizzle-orm';
import Repository from '@app/Repositories/Repository';

export default class HealthRepository extends Repository {
  public constructor() {
    super();
  }

  // Ping mínimo: prova conectividade e round-trip com o PostgreSQL.
  public async ping(): Promise<boolean> {
    const result = await this.database.execute(sql`SELECT 1 AS ok`);
    return result.rows.length === 1;
  }
}
