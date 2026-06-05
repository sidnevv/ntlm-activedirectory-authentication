import { Router } from 'express';

import { authMiddleware } from '@/middleware/auth.middleware';

import { sessionMiddleware } from '@/middleware/session.middleware';
import { checkSession, getCurrentUser, logout } from '@/controllers/auth.controller';

const router = Router();

router
  .get('/me', authMiddleware, getCurrentUser)
  .get('/check', sessionMiddleware, checkSession)
  .post('/logout', sessionMiddleware, logout);

export default router;
