import dotenv from 'dotenv';

const env = process.env.NODE_ENV ?? 'development';

dotenv.config({
  path: `.env.${env}`,
});

export const config = {
  port: Number(process.env.SSR_PORT ?? 3000),
  apiUrl: process.env.SSR_API_BASE_URL ?? '',
};
