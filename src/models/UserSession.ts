import { DataTypes, Model } from 'sequelize';

import { sequelize } from '@/config/database.config';

export class UserSession extends Model {}

UserSession.init(
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    samaccountname: { type: DataTypes.STRING },
    ip: { type: DataTypes.STRING },
    userAgent: { type: DataTypes.TEXT },
    loginAt: { type: DataTypes.DATE },
    logoutAt: { type: DataTypes.DATE },
    isActive: { type: DataTypes.BOOLEAN },
  },
  {
    sequelize,

    tableName: 'user_sessions',
  },
);
