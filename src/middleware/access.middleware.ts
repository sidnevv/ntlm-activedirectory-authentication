import { Request, Response, NextFunction } from 'express';
import { accessLogger } from '@/utils/access.logger';

export function accessMiddleware(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  res.on('finish', () => {
    accessLogger.info('HTTP_REQUEST', {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      ip: req.ip,
      user: req.session?.user?.samaccountname,
      duration: Date.now() - start,
    });
  });

  next();
}
