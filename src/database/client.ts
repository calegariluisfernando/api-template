import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool, type PoolConfig } from 'pg';
import databaseConfig, { type DatabaseConfig } from '@config/database';
import * as schema from './schema';

export function createPgPoolConfig(config: DatabaseConfig = databaseConfig): PoolConfig {
  return {
    connectionString: config.connectionString,
    max: config.pool.max,
    connectionTimeoutMillis: config.connectTimeoutMs,
  };
}

export function createPgPool(config: DatabaseConfig = databaseConfig): Pool {
  return new Pool(createPgPoolConfig(config));
}

export function createDatabaseClient(pgPool: Pool = createPgPool()) {
  return drizzle(pgPool, { schema });
}

export type DatabaseClient = ReturnType<typeof createDatabaseClient>;

// Client padrão da aplicação (lazy: criado no primeiro import).
const db: DatabaseClient = createDatabaseClient();

export default db;
