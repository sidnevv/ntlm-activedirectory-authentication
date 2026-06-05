import session from 'express-session';
import { Session } from '@/models/Session';

export class SequelizeSessionStore extends session.Store {
  async get(sid: string, callback: any) {
    try {
      const record = await Session.findByPk(sid);

      if (!record) {
        return callback(null, null);
      }

      callback(null, record.dataValues.data);
    } catch (error) {
      callback(error);
    }
  }

  async set(sid: string, sess: any, callback: any) {
    try {
      await Session.upsert({
        sid,
        expires: new Date(sess.cookie.expires),
        data: sess,
      });

      callback();
    } catch (error) {
      callback(error);
    }
  }

  async destroy(sid: string, callback: any) {
    try {
      await Session.destroy({ where: { sid } });

      callback();
    } catch (error) {
      callback(error);
    }
  }

  async touch(sid: string, sess: any, callback: any) {
    try {
      await Session.update({ expires: new Date(sess.cookie.expires) }, { where: { sid } });

      callback();
    } catch (error) {
      callback(error);
    }
  }
}
