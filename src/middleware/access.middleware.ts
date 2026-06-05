import { Request, Response, NextFunction } from 'express';

import { accessLogger } from '@/utils/access-logger';

export function loggerMiddleware(req: Request, _res: Response, next: NextFunction) {
  accessLogger(req);
  next();
}
