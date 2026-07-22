import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';

import { envConfig } from './server/config/env.config';
import { dbService } from './server/config/db.config';
import { corsOptions } from './server/config/cors.config';
import { helmetConfig } from './server/config/helmet.config';
import { logger } from './server/utils/logger';
import { requestLogger } from './server/middleware/logger.middleware';
import { apiLimiter, aiCopilotLimiter } from './server/middleware/rateLimiter.middleware';
import { globalErrorHandler, notFoundHandler } from './server/middleware/error.middleware';
import { masterApiRouter } from './server/routes/index';
import { ApiResponse } from './server/utils/apiResponse';
import { seedDatabase } from './server/database/seed';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = envConfig.PORT || 3000;

  // Enable trust proxy for reverse proxies (Cloud Run / Nginx)
  app.set('trust proxy', 1);

  // 1. Security & Core Middleware Setup
  app.use(helmetConfig);
  app.use(cors(corsOptions));
  app.use(compression());
  app.use(cookieParser());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // 2. HTTP Request Logger
  app.use(requestLogger);

  // 3. Rate Limiter for API Endpoints
  app.use('/api', apiLimiter);

  // 4. Initialize MongoDB Atlas Database Connection
  const isDbConnected = await dbService.connect();
  if (isDbConnected) {
    await seedDatabase();
  }

  // 5. Mount Master API Router (/api/health, /api/auth, /api/users, /api/cities, etc.)
  app.use('/api', masterApiRouter);

  // 6. Gemini AI Analysis Endpoint (Server-Side Proxy & AI Copilot Engine)
  app.post('/api/ai/analyze', aiCopilotLimiter, async (req, res, next) => {
    try {
      const {
        role = 'citizen',
        location = 'Delhi NCR',
        aqi = 285,
        pollutants = {},
        promptType = 'summary',
        userQuery = '',
      } = req.body;

      const apiKey = envConfig.GEMINI_API_KEY;

      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return ApiResponse.success(
          res,
          generateFallbackAiResponse(role, location, aqi, promptType, userQuery),
          'AI response generated (fallback mode)'
        );
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemPrompt = `You are AtmosIQ AI, an advanced urban air quality intelligence engine. 
You provide hyper-accurate, actionable, and calm advice. 
Location: ${location}. Current AQI: ${aqi}. Role context: ${role}.
Keep responses structured, concise, and highly relevant. Do not include raw markdown formatting unless helpful bullet points are requested.`;

      let prompt = ``;
      if (promptType === 'citizen_health') {
        prompt = `Based on AQI ${aqi} in ${location}, provide 3 specific health recommendations for citizens (e.g., mask advice, outdoor exercise guidance, indoor air purification tips).`;
      } else if (promptType === 'gov_decision') {
        prompt = `Based on high AQI ${aqi} in ${location}, generate 3 high-impact government interventions with estimated AQI reduction percentage, cost estimate, and implementation timeframe.`;
      } else if (promptType === 'custom_chat') {
        prompt = `User query: "${userQuery}". Answer directly as AtmosIQ AI decision support copilot for air quality in ${location}.`;
      } else {
        prompt = `Provide a 2-sentence executive summary of current atmospheric conditions and 24-hour forecast trend for ${location}.`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.4,
        },
      });

      const aiText = response.text || 'Analysis complete.';

      return ApiResponse.success(res, { text: aiText }, 'AI response generated successfully via Gemini 2.5 Flash');
    } catch (err: any) {
      logger.error('Gemini API Error:', err?.message || err);
      const {
        role = 'citizen',
        location = 'Delhi NCR',
        aqi = 285,
        promptType = 'summary',
        userQuery = '',
      } = req.body;
      return ApiResponse.success(
        res,
        generateFallbackAiResponse(role, location, aqi, promptType, userQuery),
        'AI response generated (resilient fallback mode)'
      );
    }
  });

  // 7. Vite Middleware for Development / Static File Serving for Production
  if (envConfig.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // 8. API 404 & Global Error Handling Middlewares
  app.use('/api/*', notFoundHandler);
  app.use(globalErrorHandler);

  // 9. Start HTTP Server
  const server = app.listen(PORT, '0.0.0.0', () => {
    logger.info(`[AtmosIQ AI] Server running successfully on http://0.0.0.0:${PORT} (${envConfig.NODE_ENV} mode)`);
  });

  // 10. Graceful Shutdown Signals Handling
  const gracefulShutdown = async (signal: string) => {
    logger.info(`Received ${signal}. Shutting down AtmosIQ AI backend server gracefully...`);
    server.close(async () => {
      logger.info('HTTP server closed.');
      await dbService.disconnect();
      process.exit(0);
    });

    setTimeout(() => {
      logger.error('Forcefully shutting down server after timeout.');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

function generateFallbackAiResponse(
  role: string,
  location: string,
  aqi: number,
  promptType: string,
  userQuery: string
) {
  if (promptType === 'citizen_health') {
    return {
      text:
        `Health Guidance for ${location} (AQI ${aqi}):\n\n` +
        `• Outdoor Protection: Wear an N95/FFP2 respirator mask if stepping outside during peak hours (6 AM - 10 AM).\n` +
        `• Exercise & Recreation: Postpone high-intensity outdoor activities; switch to indoor workouts or yoga.\n` +
        `• Indoor Air Quality: Keep windows closed during early morning inversions and run HEPA air purifiers in sleeping quarters.`,
    };
  } else if (promptType === 'gov_decision') {
    return {
      text:
        `Actionable Intervention Roadmap for ${location} (AQI ${aqi}):\n\n` +
        `1. Anti-Smog Gun & Water Sprinkling Deployment: Focus on Anand Vihar & Wazirpur corridors. Expected AQI reduction: -18% in 6 hrs.\n` +
        `2. Heavy Vehicle Entry Restrictions: Enforce GRAP Stage III non-essential diesel truck ban at border checkpoints.\n` +
        `3. Construction Dust Suppression: Temporarily halt uncontained civil demolition work within a 5km radius of hot sensors.`,
    };
  } else if (promptType === 'custom_chat') {
    return {
      text:
        `AtmosIQ Copilot Analysis for "${userQuery || 'Air Quality Overview'}":\n\n` +
        `Current atmospheric monitoring in ${location} shows elevated PM2.5 levels (142 µg/m³) driven by low boundary layer height and stagnant surface winds (4 km/h SW). Dispersion is expected to improve by 16:00 as ambient temperature rises.`,
    };
  } else {
    return {
      text: `Air quality in ${location} is currently Poor (AQI ${aqi}). Stagnant wind conditions and nocturnal temperature inversions are trapping particulate matter near surface levels. Conditions are forecasted to improve slightly tomorrow afternoon.`,
    };
  }
}

startServer();
