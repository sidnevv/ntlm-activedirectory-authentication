import express from 'express';
import cors from 'cors';
import { sessionConfig } from './config/session.config';
import { ntlmMiddleware } from './middleware/ntlm.middleware';
import authRoutes from './routes/auth.routes';
import { accessMiddleware } from '@/middleware/access.middleware';
import { errorMiddleware } from '@/middleware/error.middleware';

const app = express();

app.use(
  cors({
    origin: '*',
    credentials: true,
  }),
);
app.use(express.json());
app.use(sessionConfig);
app.use(ntlmMiddleware);
app.use(accessMiddleware);
app.use(errorMiddleware);

app.use('/api/auth', authRoutes);

export default app;
