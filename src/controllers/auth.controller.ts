import { Request, Response } from 'express';

import { sessionService } from '@/services/session.service';

export const getCurrentUser = (req: Request, res: Response): void => {
  res.json(req.user);
};

export const checkSession = (req: Request, res: Response): void => {
  res.json({
    authenticated: true,
    user: req.user,
  });
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  const samaccountname = req.session.user?.samaccountname;

  if (samaccountname) {
    await sessionService.close(samaccountname);
  }

  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        message: 'Session destroy failed',
      });
    }

    res.clearCookie('connect.sid');

    return res.sendStatus(204);
  });
};
