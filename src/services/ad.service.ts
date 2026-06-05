import { ad } from '@/config/ad.config';

export class ActiveDirectoryService {
  async findUser(username: string) {
    return new Promise<any>((resolve, reject) => {
      ad.findUser(username, (err, user) => {
        if (err) return reject(err);

        resolve(user);
      });
    });
  }

  async getGroups(username: string) {
    return new Promise<any[]>((resolve, reject) => {
      ad.getGroupMembershipForUser(username, (err, groups) => {
        if (err) return reject(err);

        resolve(groups || []);
      });
    });
  }

  async isMemberOf(username: string, group: string) {
    return new Promise<boolean>((resolve, reject) => {
      ad.isUserMemberOf(username, group, (err, result) => {
        if (err) return reject(err);

        resolve(Boolean(result));
      });
    });
  }
}
