import { GROUPS } from '@/constants/groups';
import { ROLES } from '@/constants/roles';

export function mapGroupsToRoles(groups: string[]) {
  const roles = new Set<string>();

  if (groups.includes(GROUPS.ADMIN)) {
    roles.add(ROLES.ADMIN);
  }

  if (groups.includes(GROUPS.ENGINEER)) {
    roles.add(ROLES.ENGINEER);
  }

  roles.add(ROLES.GUEST);

  return [...roles];
}
