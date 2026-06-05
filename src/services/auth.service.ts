import { ACCESS_GROUPS } from '@/constants/groups';

import { ActiveDirectoryService } from './ad.service';

import { mapGroupsToRoles } from '@/utils/mapper';
import { authLogger } from '@/utils/auth.logger';
import { AppError } from '@/utils/error';

export class AuthService {
  constructor(private readonly adService = new ActiveDirectoryService()) {}

  async authenticate(samaccountname: string) {
    const user = await this.adService.findUser(samaccountname);

    if (!user) {
      authLogger.warn('User not found', {
        login: samaccountname,
      });

      throw new AppError('USER_NOT_FOUND', 404, 'User not found');
    }

    const uac = Number(user.userAccountControl);

    if (uac & 2) {
      authLogger.warn('Blocked account login attempt', {
        login: samaccountname,
      });

      throw new AppError('USER_BLOCKED', 403, 'User is blocked');
    }

    const groups = await this.adService.getGroups(samaccountname);

    const groupNames = groups.map((group) => group.cn).filter(Boolean) as string[];

    const hasAccess = ACCESS_GROUPS.some((group) => groupNames.includes(group));

    if (!hasAccess) {
      authLogger.warn('Access denied', {
        login: samaccountname,
      });

      throw new AppError('ACCESS_DENIED', 403, 'Access denied');
    }

    return {
      samaccountname,
      displayName: user.displayName,
      email: user.mail ?? '',
      department: user.department ?? '',
      title: user.title ?? '',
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
