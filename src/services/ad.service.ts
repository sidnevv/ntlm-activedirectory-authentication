import { ad } from '@/config/ad.config';
import { IADUser } from '@/interfaces/IADUser';
import { IADGroup } from '@/interfaces/IADGroup';

export class ActiveDirectoryService {
  async findUser(username: string): Promise<IADUser | null> {
    return new Promise((resolve, reject) => {
      ad.findUser(username, (err: any, user: any) => {
        if (err) return reject(err);

        if (!user) return resolve(null);

        const mapped: IADUser = {
          sAMAccountName: user.sAMAccountName,
          displayName: user.displayName,
          mail: user.mail,
          department: user.department,
          title: user.title,
          userAccountControl: user.userAccountControl,
        };

        resolve(mapped);
      });
    });
  }

  async getGroups(username: string): Promise<IADGroup[]> {
    return new Promise((resolve, reject) => {
      ad.getGroupMembershipForUser(username, (err: any, groups: any[]) => {
        if (err) return reject(err);

        resolve(groups || []);
      });
    });
  }
}
