export const ROLES = {
  ADMIN: 'ADMIN',
  ENGINEER: 'ENGINEER',
  GUEST: 'GUEST',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
