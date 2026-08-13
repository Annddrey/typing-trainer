const isProduction = process.env.NODE_ENV === 'production';

if (!isProduction) {
  const dotenv = await import('dotenv');
  dotenv.config({ path: '.env.development' });
}

export const config = {
  port: Number(process.env.SSR_PORT || process.env.PORT || 3000),
  apiUrl: process.env.SSR_API_BASE_URL || '',
};
