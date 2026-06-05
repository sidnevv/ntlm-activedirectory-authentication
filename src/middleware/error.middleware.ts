import { Request, Response, NextFunction } from 'express';

import { logError } from '@/utils/log-error';

export function errorMiddleware(error: Error, _req: Request, res: Response, _next: NextFunction) {
  logError(error);
  res.status(500).json({
    message: 'Internal Server Error',
  });
}
