import { GROUPS } from '@/constants/groups';

import { ActiveDirectoryService } from './ad.service';

import { mapGroupsToRoles } from '@/utils/mapper';
import { authLogger } from '@/utils/auth-logger';

export class AuthService {
  constructor(private adService = new ActiveDirectoryService()) {}

  async authenticate(samaccountname: string) {
    const user = await this.adService.findUser(samaccountname);

    if (!user) {
      authLogger.warn('User not found', {
        login: samaccountname,
      });
      throw new Error('USER_NOT_FOUND');
    }

    const uac = Number(user.userAccountControl);

    if (uac & 2) {
      authLogger.warn('Blocked account login attempt', {
        login: samaccountname,
      });
      throw new Error('USER_BLOCKED');
    }

    const groups = await this.adService.getGroups(samaccountname);

    const groupNames = groups.map((g) => g.cn);

    const hasAccess = await Promise.any([
      this.adService.isMemberOf(samaccountname, GROUPS.ENGINEER),
      this.adService.isMemberOf(samaccountname, GROUPS.ADMIN),
    ]).catch(() => false);

    if (!hasAccess) {
      authLogger.warn('Access denied', {
        login: samaccountname,
      });
      throw new Error('ACCESS_DENIED');
    }

    return {
      samaccountname,
      displayName: user.displayName,
      email: user.mail,
      department: user.department,
      title: user.title,
      groups: groupNames,
      roles: mapGroupsToRoles(groupNames),
    };
  }

  async validate(samaccountname: string) {
    try {
      await this.authenticate(samaccountname);

      return true;
    } catch {
      return false;
    }
  }
}

export const authService = new AuthService();
