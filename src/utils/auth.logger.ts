import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import { baseLogger } from './logger';

const logDir = path.join(process.cwd(), 'logs');

export const authLogger = baseLogger.child({
  transports: [
    new DailyRotateFile({
      filename: `${logDir}/auth-%DATE%.log`,
      datePattern: 'YYYY-MM-DD',
      maxFiles: '30d',
    }),
  ],
});
