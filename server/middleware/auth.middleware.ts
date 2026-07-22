import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { envConfig } from '../config/env.config';
import { ApiError } from '../utils/apiError';

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: 'citizen' | 'authority' | 'admin';
  name?: string;
  organization?: string;
  assignedCity?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export const authenticateJwt = (req: Request, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    // Extract Bearer token from Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
      // Extract from HTTP-only cookie if present
      token = req.cookies.token;
    }

    if (!token) {
      // In development / demo mode, provide fallback mock authenticated user if token absent
      if (envConfig.NODE_ENV === 'development') {
        req.user = {
          id: 'usr_demo_guest_001',
          email: 'citizen.demo@atmosiq.ai',
          role: 'citizen',
          name: 'Demo Citizen',
          assignedCity: 'Hyderabad',
        };
        return next();
      }
      return next(ApiError.unauthorized('Authentication token is required. Please log in.'));
    }

    const decoded = jwt.verify(token, envConfig.JWT_SECRET) as AuthenticatedUser;
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(ApiError.unauthorized('Authentication session has expired. Please log in again.'));
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return next(ApiError.unauthorized('Invalid authentication token signature.'));
    }
    return next(ApiError.unauthorized('Authentication failed.'));
  }
};
