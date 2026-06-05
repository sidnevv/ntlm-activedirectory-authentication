import ntlm from 'express-ntlm';

import { env } from '@/config/env';

export const ntlmMiddleware = ntlm({
  domain: env.AD_DOMAIN,
  domaincontroller: env.AD_CONTROLLER,
});
