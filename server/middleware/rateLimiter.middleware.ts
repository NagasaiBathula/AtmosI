import rateLimit from 'express-rate-limit';
import { ApiError } from '../utils/apiError';

// General API Rate Limiter (100 requests / 15 minutes per IP)
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  validate: { xForwardedForHeader: false },
  handler: (req, res, next) => {
    next(ApiError.tooManyRequests('Too many requests from this IP, please try again after 15 minutes'));
  },
});

// Strict Rate Limiter for Authentication routes (15 requests / 15 minutes per IP)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  validate: { xForwardedForHeader: false },
  handler: (req, res, next) => {
    next(ApiError.tooManyRequests('Too many login/registration attempts, please try again later'));
  },
});

// AI Copilot Rate Limiter (20 requests / 1 minute)
export const aiCopilotLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  validate: { xForwardedForHeader: false },
  handler: (req, res, next) => {
    next(ApiError.tooManyRequests('Gemini AI Copilot rate limit reached. Please wait a minute before sending another query.'));
  },
});
