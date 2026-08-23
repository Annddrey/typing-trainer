const isProduction = process.env.NODE_ENV === 'production';

if (!isProduction) {
  const dotenv = await import('dotenv');

  dotenv.config({
    path: '.env.development',
  });
}

const apiUrl = process.env.SSR_API_BASE_URL;

if (isProduction && !apiUrl) {
  throw new Error('SSR_API_BASE_URL is not configured');
}

export const config = {
  port: Number(process.env.SSR_PORT || process.env.PORT || 3000),
  apiUrl: apiUrl || '',
};
