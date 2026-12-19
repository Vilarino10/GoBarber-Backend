import { createClient } from 'redis';

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST ?? 'localhost',
    port: Number(process.env.REDIS_PORT ?? 6379),
  },
  ...(process.env.REDIS_PASS ? { password: process.env.REDIS_PASS } : {}),
});

redisClient.on('error', (error) => {
  console.error('Redis Client Error:', error);
});

export default redisClient;
