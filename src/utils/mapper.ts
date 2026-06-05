import { GROUPS } from '@/constants/groups';
import { ROLES, type Role } from '@/constants/roles';

export function mapGroupsToRoles(groups: string[]): Role[] {
  const roles: Role[] = [ROLES.GUEST];

  for (const role of Object.keys(GROUPS) as Array<keyof typeof GROUPS>) {
    if (role === 'GUEST') {
      continue;
    }

    if (GROUPS[role].some((group) => groups.includes(group))) {
      roles.push(ROLES[role]);
    }
  }

  return [...new Set(roles)];
}
