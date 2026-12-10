import { AppDataSource, MongoDataSource } from './data-source';

AppDataSource.initialize()
  .then(() => {
    console.log('PostgreSQL Connected!');
  })
  .catch((error) => {
    console.error('Error connecting to PostgreSQL', error);
  });

MongoDataSource.initialize()
  .then(() => {
    console.log('MongoDB Connected!');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB', error);
  });
