import helmet from 'helmet';

export const helmetConfig = helmet({
  contentSecurityPolicy: false, // Disabled for Vite SPA compatibility in iframe preview
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  frameguard: false, // Allow AI Studio preview frame embedding
});
