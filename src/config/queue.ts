import { envRequiredString } from '@config/env';

// Configuração do broker (usada pelo publicador da outbox quando o repositório implementar).
const queueConfig = {
  get url(): string {
    // Getter adia a exigência: o processo HTTP não precisa de RabbitMQ para subir.
    return envRequiredString(process.env, 'RABBITMQ_URL');
  },
} as const;

export default queueConfig;
