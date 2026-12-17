import User from '../entities/User';

import { Not } from 'typeorm';

import IUsersRepository from '@modules/users/repositories/IUsersRepository';
import ICreateUserDTO from '@modules/users/dtos/ICreateUserDTO';
import IFindAllProvidersDTO from '@modules/users/dtos/IFindAllProvidersDTO';

import AppDataSource from '@shared/infra/typeorm/data-source';

const ormRepository = AppDataSource.getRepository(User);

const UsersRepository = ormRepository.extend({
  async findById(id: string): Promise<User | undefined> {
    const findUser = await this.findOne({
      where: { id },
    });

    return findUser || undefined;
  },

  async findByEmail(email: string): Promise<User | undefined> {
    const findUser = await this.findOne({
      where: { email },
    });

    return findUser || undefined;
  },

  async findAllProviders({
    except_user_id,
  }: IFindAllProvidersDTO): Promise<User[]> {
    let users: User[];

    if (except_user_id) {
      users = await this.find({
        where: {
          provider: true,
          id: Not(except_user_id),
        },
      });
    } else {
      users = await this.find({
        where: {
          provider: true,
        },
      });
    }

    return users;
  },

  async create(data: ICreateUserDTO): Promise<User> {
    const user = ormRepository.create(data);

    return ormRepository.save(user);
  },

  async save(user: User): Promise<User> {
    return ormRepository.save(user);
  },
}) satisfies IUsersRepository;

export default UsersRepository;
