import { Request, Response, NextFunction } from 'express';

import { authService } from '@/services/auth.service';
import { sessionService } from '@/services/session.service';

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const samaccountname: string | undefined = req.ntlm?.UserName;

    if (!samaccountname) {
      return res.status(401).json({
        message: 'Unauthorized',
      });
    }

    const user = await authService.authenticate(samaccountname);

    req.user = user;
    req.session.user = user;
    req.session.lastAdCheck = Date.now();

    await sessionService.create(user.samaccountname, req.ip || '', req.headers['user-agent'] || '');

    next();
  } catch (error) {
    next(error);
  }
}
