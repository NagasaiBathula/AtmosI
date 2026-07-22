import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/apiError';

export type UserRole = 'citizen' | 'authority' | 'admin';

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(ApiError.unauthorized('User must be authenticated to perform this action.'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        ApiError.forbidden(
          `Access denied. Role '${req.user.role}' lacks permission for this operation. Allowed roles: [${allowedRoles.join(', ')}]`
        )
      );
    }

    next();
  };
};
