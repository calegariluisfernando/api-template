// Setup dos testes de integração: exigem os serviços do docker compose do juris-infra
// (PostgreSQL/RabbitMQ) e um DATABASE_URL apontando para banco DESCARTÁVEL de teste.
// Nunca aponte para banco com dados reais.
if (!process.env['DATABASE_URL']) {
  throw new Error(
    'Testes de integração exigem DATABASE_URL (banco descartável de teste — ver README).',
  );
}
