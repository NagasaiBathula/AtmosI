import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Check for .env or env files in project root
const envPath = fs.existsSync(path.resolve(process.cwd(), '.env'))
  ? path.resolve(process.cwd(), '.env')
  : fs.existsSync(path.resolve(process.cwd(), 'env'))
  ? path.resolve(process.cwd(), 'env')
  : undefined;

if (envPath) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

export interface EnvConfig {
  PORT: number;
  NODE_ENV: string;
  CLIENT_URL: string;
  MONGODB_URI: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  GEMINI_API_KEY?: string;
  APP_URL?: string;
}

export function validateAndGetEnv(): EnvConfig {
  const PORT = parseInt(process.env.PORT || '3000', 10);
  const NODE_ENV = process.env.NODE_ENV || 'development';
  const CLIENT_URL = process.env.CLIENT_URL || process.env.APP_URL || 'http://localhost:3000';
  const MONGODB_URI = process.env.MONGODB_URI || '';
  const JWT_SECRET = process.env.JWT_SECRET || 'atmosiq_default_jwt_secret_key_2026';
  const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
  const APP_URL = process.env.APP_URL || CLIENT_URL;

  if (NODE_ENV === 'production' && !process.env.JWT_SECRET) {
    console.warn('[Env Warning] JWT_SECRET is using default value in production mode. Set JWT_SECRET in environment.');
  }

  return {
    PORT,
    NODE_ENV,
    CLIENT_URL,
    MONGODB_URI,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    GEMINI_API_KEY,
    APP_URL,
  };
}

export const envConfig = validateAndGetEnv();
