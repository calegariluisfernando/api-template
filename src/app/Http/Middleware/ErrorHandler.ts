import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import HttpException from '@app/Exceptions/HttpException';
import { HttpStatus } from '@app/Support/HttpStatus';
import logger from '@app/Support/Logger';

export default class ErrorHandler {
  public handle(err: unknown, req: Request, res: Response, next: NextFunction): void {
    if (res.headersSent) {
      next(err);
      return;
    }

    // Validação Zod na borda vira 422 com os issues estruturados (ADR 0006: Zod valida entrada).
    if (err instanceof ZodError) {
      res.status(HttpStatus.UNPROCESSABLE_ENTITY).json({
        error: { code: 'VALIDATION', message: 'Payload inválido.', issues: err.issues },
      });
      return;
    }

    if (err instanceof HttpException) {
      res.status(err.status).json({ error: { code: err.code, message: err.message } });
      return;
    }

    // Erro não mapeado: loga com stack e responde genérico — nunca vaza detalhe interno.
    logger.error({ err }, 'erro não tratado no pipeline HTTP');
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      error: { code: 'INTERNAL', message: 'Erro interno.' },
    });
  }
}
