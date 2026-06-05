import { Request, Response, NextFunction } from 'express';

import { env } from '@/config/env';

import { authService } from '@/services/auth.service';
import { authLogger } from '@/utils/auth-logger';

export async function sessionMiddleware(req: Request, res: Response, next: NextFunction) {
  if (!req.session.user) {
    return res.sendStatus(401);
  }

  const lastCheck = req.session.lastAdCheck ?? 0;
  const expired = Date.now() - lastCheck > env.SESSION_CHECK_INTERVAL;

  if (expired) {
    const valid = await authService.validate(req.session.user.samaccountname);

    if (!valid) {
      req.session.destroy(() => {});
      return res.sendStatus(403);
    }

    req.session.lastAdCheck = Date.now();
  }

  req.user = req.session.user;

  authLogger.warn('Session invalidated', {
    login: req.session.user?.samaccountname,
  });

  next();
}
