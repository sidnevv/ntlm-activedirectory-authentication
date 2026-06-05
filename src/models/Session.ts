import { DataTypes, Model, InferAttributes, InferCreationAttributes } from 'sequelize';

import { sequelize } from '@/config/database.config';

export class Session extends Model<InferAttributes<Session>, InferCreationAttributes<Session>> {
  declare sid: string;
  declare expires: Date;
  declare data: object;
}

Session.init(
  {
    sid: { type: DataTypes.STRING(255), primaryKey: true },
    expires: { type: DataTypes.DATE, allowNull: false },
    data: { type: DataTypes.JSON, allowNull: false },
  },
  {
    sequelize,
    tableName: 'app_sessions',
  },
);
