import ActiveDirectory from 'activedirectory2';

import { env } from './env';

const AD_ATTRIBUTES: string[] = [
  'distinguishedName',
  'userPrincipalName',
  'sAMAccountName',
  'mail',
  'lockoutTime',
  'whenCreated',
  'pwdLastSet',
  'userAccountControl',
  'employeeID',
  'sn',
  'givenName',
  'initials',
  'cn',
  'displayName',
  'comment',
  'description',
];

export const ad = new ActiveDirectory({
  url: env.LDAP_URL,
  baseDN: env.LDAP_BASE_DN,
  username: env.LDAP_USER,
  password: env.LDAP_PASSWORD,
  attributes: {
    // @ts-ignore
    user: ['dn', 'title', 'department', ...AD_ATTRIBUTES],
    group: ['dn', 'cn', 'description', 'distinguishedName', 'objectCategory'],
  },
});
