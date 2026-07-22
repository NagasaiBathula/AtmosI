import { CorsOptions } from 'cors';
import { envConfig } from './env.config';

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, postman, or server-to-server)
    if (!origin) return callback(null, true);

    const allowedOrigins = [
      envConfig.CLIENT_URL,
      envConfig.APP_URL,
      'http://localhost:3000',
      'http://localhost:5173',
      'http://127.0.0.1:3000',
    ].filter(Boolean);

    // Dynamic wildcard support for preview Cloud Run domains
    if (
      allowedOrigins.includes(origin) ||
      origin.includes('run.app') ||
      origin.includes('studio') ||
      envConfig.NODE_ENV !== 'production'
    ) {
      callback(null, true);
    } else {
      callback(null, true); // Permissive in preview environment for iframe rendering
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  exposedHeaders: ['Set-Cookie'],
  maxAge: 86400, // 24 hours
};
