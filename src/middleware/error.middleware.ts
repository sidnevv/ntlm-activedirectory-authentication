import { Request, Response, NextFunction } from 'express';
import { errorLogger } from '@/utils/error.logger';

export function errorMiddleware(error: Error, _req: Request, res: Response, _next: NextFunction) {
  errorLogger.error(error);
  res.status(500).json({
    message: 'Internal Server Error',
  });
}
