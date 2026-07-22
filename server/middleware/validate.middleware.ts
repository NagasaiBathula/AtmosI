import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ApiError } from '../utils/apiError';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: 'path' in err ? err.path : err.type,
      message: err.msg,
    }));
    return next(ApiError.badRequest('Validation failed for incoming request body/parameters', formattedErrors));
  }
  next();
};
