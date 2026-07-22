import { Request, Response } from 'express';
import { City } from '../models/city.model';
import { Hotspot } from '../models/hotspot.model';
import { Alert } from '../models/alert.model';
import { Report } from '../models/report.model';
import { ApiResponse } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { CITIES_DATA, MOCK_HOTSPOTS, MOCK_ALERTS } from '../../src/data/mockData';
import { isDbConnected } from '../config/db.config';

export const globalSearch = asyncHandler(async (req: Request, res: Response) => {
  const query = ((req.query.q as string) || '').trim();

  if (!query) {
    return ApiResponse.success(res, { cities: [], hotspots: [], alerts: [], reports: [] }, 'Empty search query');
  }

  const regex = new RegExp(query, 'i');

  let cities: any[] = [];
  let hotspots: any[] = [];
  let alerts: any[] = [];
  let reports: any[] = [];

  if (isDbConnected()) {
    try {
      cities = await City.find({ $or: [{ name: { $regex: regex } }, { state: { $regex: regex } }] }).limit(5);
      hotspots = await Hotspot.find({
        $or: [{ title: { $regex: regex } }, { city: { $regex: regex } }, { locationName: { $regex: regex } }],
      }).limit(5);
      alerts = await Alert.find({
        $or: [{ title: { $regex: regex } }, { city: { $regex: regex } }, { message: { $regex: regex } }],
      }).limit(5);
      reports = await Report.find({
        $or: [{ locationName: { $regex: regex } }, { city: { $regex: regex } }, { category: { $regex: regex } }, { description: { $regex: regex } }],
      }).limit(5);
    } catch (e) {
      // Fallback
    }
  }

  // Fallback to dataset if Mongo collections are empty or offline
  if (cities.length === 0) {
    cities = CITIES_DATA.filter((c) => c.name.match(regex) || c.state.match(regex)) as any[];
  }
  if (hotspots.length === 0) {
    hotspots = MOCK_HOTSPOTS.filter((h) => h.zoneName.match(regex) || h.city.match(regex)) as any[];
  }
  if (alerts.length === 0) {
    alerts = MOCK_ALERTS.filter((a) => a.title.match(regex) || a.region.match(regex) || a.message.match(regex)) as any[];
  }

  return ApiResponse.success(
    res,
    {
      query,
      results: {
        cities,
        hotspots,
        alerts,
        reports,
      },
      totalMatches: cities.length + hotspots.length + alerts.length + reports.length,
    },
    'Global search results'
  );
});
