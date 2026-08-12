import pino from 'pino';
import loggingConfig from '@config/logging';

// Logger estruturado único da aplicação (JSON em produção; pretty no dev via pino-pretty).
const logger = pino({
  level: loggingConfig.level,
  ...(loggingConfig.pretty ? { transport: { target: 'pino-pretty' } } : {}),
});

export default logger;
