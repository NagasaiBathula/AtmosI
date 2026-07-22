import { Router } from 'express';
import { dbService } from '../config/db.config';
import { ApiResponse } from '../utils/apiResponse';
import { envConfig } from '../config/env.config';

const router = Router();

router.get('/', (req, res) => {
  const dbStatus = dbService.getStatus();
  const memoryUsage = process.memoryUsage();

  const healthData = {
    status: 'ok',
    app: 'AtmosIQ AI Backend Engine',
    version: '1.0.0-phaseB2',
    environment: envConfig.NODE_ENV,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    database: {
      connected: dbStatus.isConnected,
      status: dbStatus.readyStateName,
      provider: 'MongoDB Atlas',
    },
    system: {
      platform: process.platform,
      nodeVersion: process.version,
      memory: {
        rssMB: Math.round(memoryUsage.rss / 1024 / 1024),
        heapTotalMB: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        heapUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024),
      },
    },
    services: {
      geminiAiConfigured: Boolean(envConfig.GEMINI_API_KEY),
    },
  };

  return ApiResponse.success(res, healthData, 'AtmosIQ AI backend server health status');
});

export const healthRouter = router;
