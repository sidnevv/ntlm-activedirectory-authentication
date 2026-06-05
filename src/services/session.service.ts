import { UserSession } from '@/models/UserSession';

export class SessionService {
  async create(samaccountname: string, ip: string, userAgent: string) {
    return UserSession.create({
      samaccountname,
      ip,
      userAgent,
      loginAt: new Date(),
      isActive: true,
    });
  }

  async close(login: string) {
    await UserSession.update(
      {
        logoutAt: new Date(),
        isActive: false,
      },
      {
        where: { login, isActive: true },
      },
    );
  }
}

export const sessionService = new SessionService();
