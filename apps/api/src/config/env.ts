import dotenv from 'dotenv';
import { existsSync } from 'node:fs';

const nodeEnv = process.env.NODE_ENV ?? 'development';
const envPath = nodeEnv === 'production' ? '.env.production' : '.env';

dotenv.config({ path: envPath });

if (nodeEnv === 'production' && existsSync('.env')) {
  dotenv.config({ path: '.env' });
}

function requireProductionValue(name: string, value: string | undefined) {
  if (nodeEnv === 'production' && !value) {
    throw new Error(`Missing required production environment variable: ${name}`);
  }

  return value ?? '';
}

export const env = {
  nodeEnv,
  port: Number(process.env.PORT ?? 4000),
  mongoUri: requireProductionValue('MONGODB_URI', process.env.MONGODB_URI),
  mongoDbName: process.env.MONGODB_DB_NAME ?? 'swiggyapp',
  jwtSecret: requireProductionValue('JWT_SECRET', process.env.JWT_SECRET) || 'dev-secret-key',
  otpTtlMs: Number(process.env.OTP_TTL_MS ?? 5 * 60 * 1000),
  otpProvider: process.env.OTP_PROVIDER ?? 'dev',
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID ?? '',
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN ?? '',
  twilioFromNumber: process.env.TWILIO_FROM_NUMBER ?? '',
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID ?? '',
  firebaseClientEmail: process.env.FIREBASE_CLIENT_EMAIL ?? '',
  firebasePrivateKey: process.env.FIREBASE_PRIVATE_KEY ?? '',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID ?? '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET ?? '',
  corsOrigin: process.env.CORS_ORIGIN ?? '*'
};
