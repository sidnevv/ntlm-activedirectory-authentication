import cron from 'node-cron';

import { Op } from 'sequelize';

import { Session } from '@/models/Session';

cron.schedule('0 * * * *', async () => {
  await Session.destroy({
    where: {
      expires: {
        [Op.lt]: new Date(),
      },
    },
  });
});
