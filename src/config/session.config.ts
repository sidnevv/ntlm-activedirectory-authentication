import session from 'express-session';
import { SequelizeSessionStore } from '@/stores/sequelize-session.store';
import { env } from './env';

export const sessionConfig = session({
  secret: env.SESSION_SECRET!,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  store: new SequelizeSessionStore(),
  cookie: {
    httpOnly: true,
    secure: false,
    maxAge: 8 * 60 * 60 * 1000,
  },
});
