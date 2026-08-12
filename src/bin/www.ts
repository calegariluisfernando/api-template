import app from '../app';
import Server from '@bootstrap/server';
import { runMigrations } from '@database/migrate';

// Aplica as migrations pendentes ANTES de subir o servidor, garantindo que o schema
// esteja atualizado a cada deploy. Pode ser desativado com DB_MIGRATE_ON_BOOT=false.
async function bootstrap(): Promise<void> {
  if (process.env['DB_MIGRATE_ON_BOOT'] !== 'false') {
    await runMigrations();
  }

  new Server(app).start();
}

void bootstrap().catch((error: unknown) => {
  // Falha de migration no boot é fatal: não sobe a aplicação com schema desatualizado.
  console.error('Falha ao aplicar migrations no boot — encerrando.', error);
  process.exit(1);
});
