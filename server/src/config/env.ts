/**
 * Reads settings from environment variables (the .env file).
 * getEnv() is a small helper: it returns the variable's value,
 * or the fallback you pass, or a clear error if a required
 * variable is missing.
 */
import 'dotenv/config';

/**
 * Environment configuration (tutorial 2 pattern: getEnv throws when a
 * required variable is missing). DATABASE_URL is intentionally optional:
 * when it is absent the server falls back to an in-memory MongoDB for
 * local demo only — see src/config/db.ts.
 */
const getEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const getEnvOptional = (key: string, fallback: string): string =>
  process.env[key] || fallback;

if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('Missing required environment variable: JWT_SECRET');
}
if (!process.env.JWT_SECRET) {
  console.warn(
    '[env] JWT_SECRET is not set — using an insecure development default. Set JWT_SECRET in .env before any real deployment.',
  );
}

export const env = {
  PORT: Number(process.env.PORT ?? 5000),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  DATABASE_URL: process.env.DATABASE_URL || '',
  JWT_SECRET: getEnvOptional(
    'JWT_SECRET',
    'parcelpro-dev-secret-change-me',
  ),
  JWT_EXPIRES_IN: getEnvOptional('JWT_EXPIRES_IN', '7d'),
  SSLCZ_STORE_ID: getEnvOptional('SSLCZ_STORE_ID', 'testbox'),
  SSLCZ_STORE_PASSWD: getEnvOptional('SSLCZ_STORE_PASSWD', 'qwerty'),
  SSLCZ_SANDBOX: getEnvOptional('SSLCZ_SANDBOX', 'true') === 'true',
  APP_BASE_URL: getEnvOptional('APP_BASE_URL', 'http://localhost:5000'),
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
  ALLOW_PAYMENT_SIMULATION:
    getEnvOptional('ALLOW_PAYMENT_SIMULATION', 'true') === 'true',
};

export { getEnv };
export default env;
