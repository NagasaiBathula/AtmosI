import { Router } from 'express';
import { ApiResponse } from '../utils/apiResponse';

const router = Router();

const openApiDoc = {
  openapi: '3.0.0',
  info: {
    title: 'AtmosIQ AI - Urban Air Quality Intelligence Platform API',
    version: '1.0.0',
    description:
      'Production RESTful backend services providing real-time AQI telemetry, neural forecasting, pollution hotspot monitoring, citizen grievance reports, and Gemini AI decision support.',
  },
  servers: [
    {
      url: '/api',
      description: 'Primary API Gateway',
    },
  ],
  paths: {
    '/health': {
      get: {
        summary: 'Server Health & Diagnostics Check',
        responses: { '200': { description: 'System health summary' } },
      },
    },
    '/auth/register': {
      post: {
        summary: 'Register new user account (Citizen or Officer)',
        responses: { '201': { description: 'User account created with JWT token' } },
      },
    },
    '/auth/login': {
      post: {
        summary: 'Authenticate user credentials',
        responses: { '200': { description: 'User session started with JWT cookie' } },
      },
    },
    '/auth/me': {
      get: {
        summary: 'Get current authenticated user profile context',
        responses: { '200': { description: 'Authenticated user profile' } },
      },
    },
    '/cities': {
      get: {
        summary: 'List monitored cities & active sensor counts',
        responses: { '200': { description: 'List of cities' } },
      },
    },
    '/aqi/live': {
      get: {
        summary: 'Get real-time live AQI telemetry & sensor stations',
        responses: { '200': { description: 'Live sensor records' } },
      },
    },
    '/forecast/24h': {
      get: {
        summary: 'Get 24-hour predictive neural AQI forecast',
        responses: { '200': { description: '24-hour hourly AQI projections' } },
      },
    },
    '/hotspots': {
      get: {
        summary: 'Get active pollution hotspots & severity clusters',
        responses: { '200': { description: 'Active pollution hotspots' } },
      },
    },
    '/alerts': {
      get: {
        summary: 'Get active emergency air quality advisories & GRAP alerts',
        responses: { '200': { description: 'Active alerts' } },
      },
    },
    '/reports': {
      get: {
        summary: 'List citizen environmental grievance violation reports',
        responses: { '200': { description: 'Reports list' } },
      },
      post: {
        summary: 'Submit new citizen environmental grievance report',
        responses: { '201': { description: 'Report created' } },
      },
    },
    '/ai/analyze': {
      post: {
        summary: 'Invoke Google Gemini 2.5 Flash AI Decision Support Copilot',
        responses: { '200': { description: 'AI analysis text and recommendations' } },
      },
    },
    '/search': {
      get: {
        summary: 'Global search across cities, hotspots, alerts, and reports',
        responses: { '200': { description: 'Search results' } },
      },
    },
  },
};

router.get('/openapi.json', (req, res) => {
  res.json(openApiDoc);
});

router.get('/', (req, res) => {
  return ApiResponse.success(res, openApiDoc, 'AtmosIQ AI API Documentation (OpenAPI v3.0)');
});

export const docsRoutes = router;
