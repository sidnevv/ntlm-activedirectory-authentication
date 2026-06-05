import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  PORT: Number(process.env.PORT),
  SESSION_SECRET: process.env.SESSION_SECRET!,
  AD_DOMAIN: process.env.AD_DOMAIN!,
  AD_CONTROLLER: process.env.AD_CONTROLLER!,
  LDAP_URL: process.env.LDAP_URL!,
  LDAP_BASE_DN: process.env.LDAP_BASE_DN!,
  LDAP_USER: process.env.LDAP_USER!,
  LDAP_PASSWORD: process.env.LDAP_PASSWORD!,
  SESSION_CHECK_INTERVAL: Number(process.env.SESSION_CHECK_INTERVAL),
  DB_HOST: process.env.DB_HOST!,
  DB_PORT: Number(process.env.DB_PORT),
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
};
