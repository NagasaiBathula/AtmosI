import { Request, Response } from 'express';
import { Settings } from '../models/settings.model';
import { ApiResponse } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const getSystemSettings = asyncHandler(async (req: Request, res: Response) => {
  const settings = await Settings.find();

  if (settings.length === 0) {
    const defaultSettings = {
      aqiThresholds: {
        good: 50,
        moderate: 100,
        unhealthySensitive: 150,
        unhealthy: 200,
        veryUnhealthy: 300,
        hazardous: 500,
      },
      grapEnforcementStage: 'STAGE_III',
      aiModelPreference: 'gemini-2.5-flash',
      autoAlertBroadcasting: true,
      maxGrievanceResponseHours: 24,
    };
    return ApiResponse.success(res, defaultSettings, 'System configuration settings');
  }

  return ApiResponse.success(res, settings, 'System configuration settings');
});

export const updateSystemSettings = asyncHandler(async (req: Request, res: Response) => {
  const { key, value, description } = req.body;

  const setting = await Settings.findOneAndUpdate(
    { key },
    { key, value, description, updatedBy: req.user?.email || 'admin' },
    { upsert: true, new: true }
  );

  return ApiResponse.success(res, setting, `System setting '${key}' updated successfully`);
});
