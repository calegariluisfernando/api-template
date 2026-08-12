import { envNumber, envString } from '@config/env';

export interface DatabaseConfig {
  connectionString: string;
  pool: { max: number };
  connectTimeoutMs: number;
}

const databaseConfig: DatabaseConfig = {
  // Default de desenvolvimento local (compose do juris-infra); produção SEMPRE define a sua.
  connectionString: envString(process.env, 'DATABASE_URL', 'postgres://dev:dev@localhost:5432/app'),
  pool: { max: envNumber(process.env, 'DB_POOL_MAX', 10) },
  connectTimeoutMs: envNumber(process.env, 'DB_CONNECT_TIMEOUT_MS', 5000),
};

export default databaseConfig;
