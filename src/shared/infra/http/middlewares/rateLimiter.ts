import { Request, Response, NextFunction } from 'express';
import { createClient } from 'redis';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import AppError from '@shared/errors/AppError';

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST ?? 'localhost',
    port: Number(process.env.REDIS_PORT ?? 6379),
  },
  ...(process.env.REDIS_PASS ? { password: process.env.REDIS_PASS } : {}),
});

redisClient.on('error', (error) => {
  console.error('Redis Client Error', error);
});

const limiter = new RateLimiterRedis({
  storeClient: redisClient,
  useRedisPackage: true,
  keyPrefix: 'ratelimit',
  points: 5,
  duration: 5,
});

export default async function rateLimiter(
  request: Request,
  response: Response,
  next: NextFunction,
): Promise<void> {
  try {
    await limiter.consume(request.ip ?? 'unknwon');

    return next();
  } catch (err) {
    console.error(err);
    if (err instanceof Error) throw new AppError('Too many requests', 429);
  }
}
