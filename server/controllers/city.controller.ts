import { Request, Response } from 'express';
import { City } from '../models/city.model';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import { asyncHandler } from '../utils/asyncHandler';
import { fetchAllLiveCities, MONITORED_CITIES, fetchLiveCityAqi } from '../services/realtimeAqi.service';
import { isDbConnected } from '../config/db.config';

export const getCities = asyncHandler(async (req: Request, res: Response) => {
  const liveCities = await fetchAllLiveCities();
  return ApiResponse.success(res, liveCities, 'Live real-time city air quality telemetry');
});

export const getCityByName = asyncHandler(async (req: Request, res: Response) => {
  const { name } = req.params;
  const match = MONITORED_CITIES.find((c) => c.name.toLowerCase() === name.toLowerCase()) || MONITORED_CITIES[0];
  const liveData = await fetchLiveCityAqi(match);
  return ApiResponse.success(res, liveData, `Live details for ${name}`);
});

export const createCity = asyncHandler(async (req: Request, res: Response) => {
  const { name, state, coordinates, activeSensorsCount, currentAqi, dominantPollutant, tier } = req.body;

  if (!name || !state || !coordinates) {
    throw ApiError.badRequest('Name, state, and coordinates are required');
  }

  const newCity = await City.create({
    name,
    state,
    location: { type: 'Point', coordinates },
    activeSensorsCount: activeSensorsCount || 5,
    currentAqi: currentAqi || 100,
    dominantPollutant: dominantPollutant || 'PM2.5',
    tier: tier || 'Tier 1',
  });

  return ApiResponse.created(res, newCity, 'City created successfully');
});
