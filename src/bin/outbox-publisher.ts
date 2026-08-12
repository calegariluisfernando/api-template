import logger from '@app/Support/Logger';

// Entrypoint do PUBLICADOR DA OUTBOX — segundo processo padrão das APIs da Aurea.
//
// Contrato (juris-docs/docs/architecture/database-juris-api.md, seções 6.2 e 9):
// - lê a outbox em lote com FOR UPDATE SKIP LOCKED, na ordem de `seq`, SEMPRE com os
//   predicados completos (published_at IS NULL AND abandoned_at IS NULL);
// - publica no broker e SÓ DEPOIS marca published_at (publicar-antes-de-marcar);
// - falha atribuível à mensagem incrementa attempts com backoff; queda de broker faz
//   ROLLBACK do lote sem contar tentativa;
// - abandono é terminal, classificado e ALARMADO — nunca silencioso.
//
// Este template não implementa o laço: cada repositório o implementa contra o seu
// schema, seguindo o contrato acima. O esqueleto abaixo fixa o ciclo de vida do processo.
function main(): void {
  logger.info('outbox-publisher: implementar o laço da seção 6.2 no repositório concreto.');
}

try {
  main();
} catch (error) {
  logger.error({ err: error }, 'outbox-publisher: falha fatal — encerrando.');
  process.exit(1);
}
