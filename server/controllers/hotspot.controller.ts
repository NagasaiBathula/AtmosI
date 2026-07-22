import { Request, Response } from 'express';
import { Hotspot } from '../models/hotspot.model';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import { asyncHandler } from '../utils/asyncHandler';
import { MOCK_HOTSPOTS } from '../../src/data/mockData';
import { isDbConnected } from '../config/db.config';

export const getHotspots = asyncHandler(async (req: Request, res: Response) => {
  const city = req.query.city as string;

  let hotspots: any[] = [];
  if (isDbConnected()) {
    try {
      let query = {};
      if (city) {
        query = { city: new RegExp(`^${city}$`, 'i') };
      }
      hotspots = await Hotspot.find(query).sort({ aqiLevel: -1 });
    } catch (e) {
      hotspots = [];
    }
  }

  if (hotspots.length === 0) {
    let filtered = MOCK_HOTSPOTS;
    if (city) {
      filtered = MOCK_HOTSPOTS.filter((h) => h.city.toLowerCase() === city.toLowerCase());
    }
    return ApiResponse.success(res, filtered, 'Pollution hotspots retrieved');
  }

  return ApiResponse.success(res, hotspots, 'Pollution hotspots retrieved');
});

export const createHotspot = asyncHandler(async (req: Request, res: Response) => {
  const { title, city, locationName, coordinates, aqiLevel, primarySource, severity, recommendedAction } = req.body;

  if (!title || !city || !coordinates || aqiLevel === undefined) {
    throw ApiError.badRequest('Title, city, coordinates, and aqiLevel are required');
  }

  const newHotspot = await Hotspot.create({
    title,
    city,
    locationName: locationName || city,
    location: { type: 'Point', coordinates },
    aqiLevel,
    primarySource: primarySource || 'Industrial Discharge',
    severity: severity || 'High',
    recommendedAction: recommendedAction || 'Deploy anti-smog gun and inspect facility emissions.',
  });

  return ApiResponse.created(res, newHotspot, 'Pollution hotspot registered successfully');
});
