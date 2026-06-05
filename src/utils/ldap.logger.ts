import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import { baseLogger } from './logger';

const logDir = path.join(process.cwd(), 'logs');

export const ldapLogger = baseLogger.child({
  transports: [
    new DailyRotateFile({
      filename: `${logDir}/ldap-%DATE%.log`,
      datePattern: 'YYYY-MM-DD',
      maxFiles: '14d',
    }),
  ],
});
