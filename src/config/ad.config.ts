import ActiveDirectory from 'activedirectory2';

import { env } from './env';

export const ad = new ActiveDirectory({
  url: env.LDAP_URL,
  baseDN: env.LDAP_BASE_DN,
  username: env.LDAP_USER,
  password: env.LDAP_PASSWORD,
});
