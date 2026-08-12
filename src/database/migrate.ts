import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Pool } from 'pg';
import { createPgPool } from '@database/client';
import logger from '@app/Support/Logger';

const MIGRATIONS_DIR = join(__dirname, 'migrations');

// Runner de migrations SQL puro (ADR 0013): aplica os arquivos .sql em ordem lexicográfica,
// cada um dentro de uma transação, registrando em schema_migrations. Sem mágica de ORM.
export async function runMigrations(pool: Pool = createPgPool()): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(
      `CREATE TABLE IF NOT EXISTS schema_migrations (
         name text PRIMARY KEY,
         applied_at timestamptz NOT NULL DEFAULT now()
       )`,
    );

    const applied = new Set(
      (await client.query<{ name: string }>('SELECT name FROM schema_migrations')).rows.map(
        (row) => row.name,
      ),
    );

    const files = readdirSync(MIGRATIONS_DIR)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      if (applied.has(file)) continue;
      const sqlText = readFileSync(join(MIGRATIONS_DIR, file), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sqlText);
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        logger.info({ migration: file }, 'migration aplicada');
      } catch (error) {
        await client.query('ROLLBACK');
        throw new Error(`Migration ${file} falhou`, { cause: error });
      }
    }
  } finally {
    client.release();
    await pool.end();
  }
}

// Execução direta: pnpm db:migrate
if (require.main === module) {
  runMigrations().catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
}
