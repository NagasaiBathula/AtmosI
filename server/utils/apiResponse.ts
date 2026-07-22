import { Response } from 'express';

export interface ApiResponseData<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: Record<string, any>;
  timestamp: string;
}

export class ApiResponse {
  static success<T>(
    res: Response,
    data?: T,
    message = 'Request completed successfully',
    statusCode = 200,
    meta?: Record<string, any>
  ): Response {
    const responsePayload: ApiResponseData<T> = {
      success: true,
      message,
      data,
      meta,
      timestamp: new Date().toISOString(),
    };
    return res.status(statusCode).json(responsePayload);
  }

  static created<T>(
    res: Response,
    data?: T,
    message = 'Resource created successfully',
    meta?: Record<string, any>
  ): Response {
    return this.success(res, data, message, 201, meta);
  }

  static error(
    res: Response,
    message = 'An error occurred',
    statusCode = 500,
    errors?: any
  ): Response {
    return res.status(statusCode).json({
      success: false,
      error: {
        code: statusCode,
        message,
        details: errors || null,
      },
      timestamp: new Date().toISOString(),
    });
  }
}
