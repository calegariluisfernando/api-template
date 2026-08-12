import express, { Express } from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import responseTime from 'response-time';
import RequestLogger from '@app/Http/Middleware/RequestLogger';
import appConfig from '@config/app';
import loggingConfig from '@config/logging';

export default class Kernel {
  public register(app: Express): void {
    // Proxies confiáveis para o Express extrair o IP real via X-Forwarded-For.
    app.set('trust proxy', appConfig.trustProxyList);

    // Camada de proteção HTTP aplicada antes de qualquer rota.
    app.use(helmet());

    // Política de acesso entre origens definida pela configuração da aplicação.
    app.use(cors({ origin: appConfig.cors.origins }));

    // Reduz o tamanho das respostas antes de enviá-las ao cliente.
    app.use(compression());

    // Mede o tempo de resposta (header X-Response-Time).
    app.use(responseTime());

    // Registra cada requisição HTTP no formato definido para o ambiente atual.
    if (loggingConfig.http.enabled) {
      const requestLogger = new RequestLogger();
      app.use((req, res, next) => requestLogger.handle(req, res, next));
    }

    // Corpo JSON com limite explícito.
    app.use(express.json({ limit: appConfig.jsonBodyLimit }));
  }
}
