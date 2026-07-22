import { Request, Response } from 'express';
import { Alert } from '../models/alert.model';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import { asyncHandler } from '../utils/asyncHandler';
import { MOCK_ALERTS } from '../../src/data/mockData';
import { isDbConnected } from '../config/db.config';

export const getActiveAlerts = asyncHandler(async (req: Request, res: Response) => {
  const city = req.query.city as string;

  let alerts: any[] = [];
  if (isDbConnected()) {
    try {
      let query: any = { broadcastStatus: 'active' };
      if (city) {
        query.city = { $regex: new RegExp(`^${city}$`, 'i') };
      }
      alerts = await Alert.find(query).sort({ createdAt: -1 });
    } catch (e) {
      alerts = [];
    }
  }

  if (alerts.length === 0) {
    let filtered = MOCK_ALERTS;
    if (city) {
      filtered = MOCK_ALERTS.filter((a) => a.region.toLowerCase() === city.toLowerCase());
    }
    return ApiResponse.success(res, filtered, 'Active alerts retrieved');
  }

  return ApiResponse.success(res, alerts, 'Active alerts retrieved');
});

export const broadcastAlert = asyncHandler(async (req: Request, res: Response) => {
  const { title, city, severity, category, message, affectedZones } = req.body;

  if (!title || !city || !message) {
    throw ApiError.badRequest('Title, city, and message are required');
  }

  const alertId = `ALT-${Date.now().toString().slice(-6)}`;

  const newAlert = await Alert.create({
    alertId,
    title,
    city,
    severity: severity || 'warning',
    category: category || 'SMOG_ADVISORY',
    message,
    affectedZones: affectedZones || [city],
    issuedBy: req.user?.name || 'Government Officer',
    broadcastStatus: 'active',
  });

  return ApiResponse.created(res, newAlert, 'Alert broadcasted successfully');
});
