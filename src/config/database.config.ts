import { Sequelize } from 'sequelize';
import { env } from '@/config/env';

export const sequelize = new Sequelize(env.DB_NAME!, env.DB_USER!, env.DB_PASSWORD!, {
  host: env.DB_HOST || 'localhost',
  port: Number(env.DB_PORT) || 3306,
  dialect: 'mysql',
  logging: (msg: string): void => console.log(msg),
});
