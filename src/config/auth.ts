import { SignOptions } from 'jsonwebtoken';

interface AuthConfig {
  jwt: {
    secret: string;
    expiresIn: NonNullable<SignOptions['expiresIn']>;
  };
}

const appSecret = process.env.APP_SECRET;

if (!appSecret) {
  throw new Error('APP_SECRET is not defined');
}

const authConfig: AuthConfig = {
  jwt: {
    secret: appSecret,
    expiresIn: '1d',
  },
};

export default authConfig;
