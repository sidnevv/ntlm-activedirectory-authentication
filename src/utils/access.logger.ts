import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import { baseLogger } from './logger';

const logDir = path.join(process.cwd(), 'logs');

export const accessLogger = baseLogger.child({
  transports: [
    new DailyRotateFile({
      filename: `${logDir}/access-%DATE%.log`,
      datePattern: 'YYYY-MM-DD',
      maxFiles: '7d',
    }),
  ],
});
