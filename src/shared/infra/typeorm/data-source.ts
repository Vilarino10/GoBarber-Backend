import 'reflect-metadata';
import { DataSource } from 'typeorm';

import Appointment from '@modules/appointments/infra/typeorm/entities/Appointment';
import User from '@modules/users/infra/typeorm/entities/User';
import UserToken from '@modules/users/infra/typeorm/entities/UserToken';

import Notification from '@modules/notifications/infra/typeorm/schemas/Notification';

//PostgreSQL
const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'docker',
  database: 'gostack_gobarber',

  synchronize: false,
  logging: false,

  entities: [Appointment, User, UserToken],
  migrations: ['./src/shared/infra/typeorm/migrations/*.ts'],
});

//MongoDB
const MongoDataSource = new DataSource({
  type: 'mongodb',
  host: 'localhost',
  port: 27017,
  database: 'gobarber',
  synchronize: false,
  entities: [Notification],
});

export { AppDataSource, MongoDataSource };

export default AppDataSource;
