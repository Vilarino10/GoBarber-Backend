interface ICacheConfig {
  driver: 'redis';

  config: {
    redis: {
      host: string;
      port: number;
      password?: string;
    };
  };
}

export default {
  driver: 'redis',

  config: {
    redis: {
      host: 'localhost',
      port: 6379,
    },
  },
} satisfies ICacheConfig;
