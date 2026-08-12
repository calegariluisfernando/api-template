import db, { type DatabaseClient } from '@database/client';

// Base de todos os repositories: recebe o client por injeção (testável) com default real.
export abstract class Repository {
  protected constructor(protected readonly database: DatabaseClient = db) {}
}

export default Repository;
