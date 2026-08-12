# juris-api-template

Modelo de repositório de **API** do Projeto Juris (plataforma **Aurea**). Use pelo botão
**"Use this template"** do Forgejo — o repositório novo nasce com a estrutura, as convenções e
o pipeline da casa.

## Estrutura

```
src/
  app.ts              monta o Express (Kernel → Providers → 404 → ErrorHandler)
  bin/                entrypoints de processo
    www.ts              servidor HTTP (aplica migrations no boot)
    outbox-publisher.ts publicador da outbox (segundo processo padrão da Aurea)
  bootstrap/          inicialização (providers, server)
  app/
    Exceptions/         exceções HTTP tipadas
    Http/               Kernel (middlewares globais), Controllers, Middleware
    Models/             modelos (Drizzle)
    Providers/          service providers (rotas, etc.)
    Repositories/       acesso a dados (base: Repository.ts)
    Services/           regra de aplicação
    Support/            utilitários (Logger, HttpStatus, ...)
  config/             configuração tipada por tema (via env.ts)
  database/
    client.ts           pool pg + Drizzle
    migrate.ts          runner de migrations SQL puro (fonte da verdade do schema)
    migrations/         *.sql numerado — escreva SQL, não deixe ORM gerar (ADR 0013)
    schema/             schema Drizzle SÓ para tipagem de queries (sincronia manual)
    seeders/
  routes/             v1.ts agrega modules/; docs.ts serve o OpenAPI
  docs/openapi.yaml   contrato da API
__tests__/            unit/ e integration/ (FORA de src, decisão dos fundadores)
```

## Convenções herdadas do workspace

- **Stack**: TypeScript `strict`, Node `^24.18.0` (engine-strict), Express 5, **Zod na borda**
  (validação de entrada — erros viram 422 automaticamente no ErrorHandler), pnpm.
- **Dados**: PostgreSQL + **Drizzle no modo híbrido do ADR 0013** — queries tipadas pelo ORM,
  schema definido por **migrations SQL numeradas** (o desenho vem do `dba`), transações sempre
  explícitas (`db.transaction`). Identificadores conforme **ADR 0012** (UUIDv7 de aplicação,
  `<entidade>_id`, catálogos com chave natural, `_code` para FK de catálogo).
- **Outbox**: eventos nascem na MESMA transação da mudança de estado; o publicador é o processo
  de `bin/outbox-publisher.ts` e segue o contrato de `juris-docs/docs/architecture/`.
- **Fluxo Git**: ADR 0010 — `development` permanente, trabalho em `feature/<issue>/<slug>`,
  squash para `development`, promoção com merge commit para `main`.
- **Pacote compartilhado**: `@juris/shared` via registry npm do Forgejo (scope mapeado em
  `pnpm-workspace.yaml`; credencial de leitura por máquina/CI, nunca versionada).

## Desenvolvimento

```bash
pnpm install
cp .env.example .env      # ajuste; o compose local vem do juris-infra
pnpm dev                  # HTTP em watch
pnpm test:unit            # rápidos, sem dependências
pnpm test:integration     # exigem Postgres/RabbitMQ do juris-infra
pnpm db:migrate           # aplica as migrations SQL pendentes
```
