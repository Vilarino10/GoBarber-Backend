import INotificationsRepository from '@modules/notifications/repositories/INotificationsRepository';
import ICreateNotificationDTO from '@modules/notifications/dtos/ICreateNotificationDTO';

import Notification from '../schemas/Notification';

import { MongoDataSource } from '@shared/infra/typeorm/data-source';

const ormRepository = MongoDataSource.getMongoRepository(Notification);

const NotificationsRepository = ormRepository.extend({
  async create({
    content,
    recipient_id,
  }: ICreateNotificationDTO): Promise<Notification> {
    const notification = ormRepository.create({
      content,
      recipient_id,
    });

    return ormRepository.save(notification);
  },
}) satisfies INotificationsRepository;

export default NotificationsRepository;
