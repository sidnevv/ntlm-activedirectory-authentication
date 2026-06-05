import app from './app';

import { sequelize } from './config/database.config';

async function bootstrap() {
  await sequelize.authenticate();

  await sequelize.sync();

  app.listen(process.env.PORT, () => {
    console.log(`🚀: Server started on ${process.env.PORT}`);
  });
}

bootstrap();
