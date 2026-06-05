import { Request, Response } from 'express';

import { errorLogger } from '@/utils/error.logger';
import { AppError } from '@/utils/error';

export function errorMiddleware(err: Error, req: Request, res: Response) {
  if (err instanceof AppError) {
    errorLogger.warn(err.code, {
      message: err.message,
      url: req.originalUrl,
      samaccountname: req.session.user?.samaccountname,
    });

    return res.status(err.statusCode).json({
      success: false,
      code: err.code,
      message: err.message,
      details: err.details,
    });
  }

  errorLogger.error('UNHANDLED_ERROR', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
  });

  return res.status(500).json({
    success: false,
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Internal server error',
  });
}
