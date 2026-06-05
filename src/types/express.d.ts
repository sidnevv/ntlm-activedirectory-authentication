import { UserInfo } from './auth';

declare global {
  namespace Express {
    interface Request {
      user?: UserInfo;
      ntlm?: {
        UserName: string;
        DomainName: string;
        Workstation: string;
      };
    }
  }
}

declare module 'express-session' {
  interface SessionData {
    user?: UserInfo;
    lastAdCheck?: number;
  }
}

export {};
