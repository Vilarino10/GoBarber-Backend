import 'reflect-metadata';
import { DataSource } from 'typeorm';

import Appointment from '@modules/appointments/infra/typeorm/entities/Appointment';
import User from '@modules/users/infra/typeorm/entities/User';
import UserToken from '@modules/users/infra/typeorm/entities/UserToken';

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

export default AppDataSource;
