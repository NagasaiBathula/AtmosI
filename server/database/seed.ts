import bcrypt from 'bcryptjs';
import { User } from '../models/user.model';
import { City } from '../models/city.model';
import { AqiRecord } from '../models/aqi.model';
import { Weather } from '../models/weather.model';
import { Forecast } from '../models/forecast.model';
import { Hotspot } from '../models/hotspot.model';
import { Alert } from '../models/alert.model';
import { Report } from '../models/report.model';
import { HealthAdvice } from '../models/healthAdvice.model';
import { logger } from '../utils/logger';
import { CITIES_DATA, MOCK_HOTSPOTS, MOCK_ALERTS, MOCK_SENSOR_STATIONS } from '../../src/data/mockData';

export async function seedDatabase() {
  try {
    logger.info('[Seed] Checking MongoDB seed state...');

    // 1. Seed Users if empty
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      logger.info('[Seed] Seeding default users (Citizen, Officer, Admin)...');
      const hashedPassword = await bcrypt.hash('AtmosIQPass2026!', 10);

      await User.create([
        {
          name: 'Ananya Sharma',
          email: 'citizen@atmosiq.ai',
          passwordHash: hashedPassword,
          role: 'citizen',
          assignedCity: 'Hyderabad',
          savedLocations: ['Hyderabad', 'Delhi NCR', 'Bengaluru'],
          healthProfile: { sensitiveGroup: true, respiratoryConditions: ['Asthma'] },
        },
        {
          name: 'Rajesh Verma',
          email: 'officer@atmosiq.ai',
          passwordHash: hashedPassword,
          role: 'authority',
          organization: 'State Pollution Control Board (SPCB)',
          assignedCity: 'Delhi NCR',
          phone: '+91 98765 43210',
        },
        {
          name: 'System Admin',
          email: 'admin@atmosiq.ai',
          passwordHash: hashedPassword,
          role: 'admin',
          organization: 'Ministry of Environment & Climate Change',
          assignedCity: 'New Delhi',
        },
      ]);
      logger.info('[Seed] Default users created.');
    }

    // 2. Seed Cities if empty
    const cityCount = await City.countDocuments();
    if (cityCount === 0) {
      logger.info('[Seed] Seeding default cities...');
      const cityDocs = CITIES_DATA.map((c) => ({
        name: c.name,
        state: c.state,
        country: 'India',
        location: { type: 'Point', coordinates: [78.4867, 17.385] },
        activeSensorsCount: c.stationsCount || 10,
        currentAqi: c.currentAqi,
        dominantPollutant: 'PM2.5',
        tier: 'Tier 1',
      }));
      await City.insertMany(cityDocs as any);
      logger.info('[Seed] Cities seeded.');
    }

    // 3. Seed Sensor Stations / AQI Records if empty
    const aqiCount = await AqiRecord.countDocuments();
    if (aqiCount === 0) {
      logger.info('[Seed] Seeding AQI sensor telemetry...');
      const sensorDocs = MOCK_SENSOR_STATIONS.map((s) => ({
        city: s.city,
        stationId: s.id,
        stationName: s.name,
        location: { type: 'Point', coordinates: [s.lng, s.lat] },
        aqi: s.aqi,
        category: s.aqi > 200 ? 'Very Unhealthy' : s.aqi > 100 ? 'Moderate' : 'Good',
        pollutants: s.pollutants,
        status: 'online',
        timestamp: new Date(),
      }));
      await AqiRecord.insertMany(sensorDocs as any);
      logger.info('[Seed] AQI telemetry seeded.');
    }

    // 4. Seed Weather
    const weatherCount = await Weather.countDocuments();
    if (weatherCount === 0) {
      logger.info('[Seed] Seeding weather snapshots...');
      await Weather.create({
        city: 'Hyderabad',
        temperatureC: 31,
        humidityPercent: 62,
        windSpeedKmh: 12,
        windDirection: 'SW',
        windDegree: 225,
        visibilityKm: 6,
        pressureHpa: 1011,
        condition: 'Hazy Sun',
        timestamp: new Date(),
      });
    }

    // 5. Seed Hotspots
    const hotspotCount = await Hotspot.countDocuments();
    if (hotspotCount === 0) {
      logger.info('[Seed] Seeding hotspots...');
      const hotspotDocs = MOCK_HOTSPOTS.map((h) => ({
        title: h.zoneName,
        city: h.city,
        locationName: h.zoneName,
        location: { type: 'Point', coordinates: [h.lng, h.lat] },
        aqiLevel: h.currentAqi,
        primarySource: 'Industrial Discharge',
        severity: h.riskLevel === 'Critical' ? 'Critical' : 'High',
        recommendedAction: h.recommendedAction,
        isActive: true,
      }));
      await Hotspot.insertMany(hotspotDocs as any);
      logger.info('[Seed] Hotspots seeded.');
    }

    // 6. Seed Alerts
    const alertCount = await Alert.countDocuments();
    if (alertCount === 0) {
      logger.info('[Seed] Seeding alerts...');
      const alertDocs = MOCK_ALERTS.map((a) => ({
        alertId: a.id,
        title: a.title,
        city: a.region,
        severity: a.severity,
        category: 'SMOG_ADVISORY',
        message: a.message,
        affectedZones: [a.region],
        issuedBy: 'AtmosIQ System',
        broadcastStatus: 'active',
      }));
      await Alert.insertMany(alertDocs as any);
      logger.info('[Seed] Alerts seeded.');
    }

    // 7. Seed Health Advice Reference Matrix
    const healthCount = await HealthAdvice.countDocuments();
    if (healthCount === 0) {
      logger.info('[Seed] Seeding Health Advice reference matrix...');
      await HealthAdvice.create([
        {
          aqiCategory: 'Good',
          minAqi: 0,
          maxAqi: 50,
          generalPublicAdvice: ['Air quality is ideal for outdoor sports and activities.', 'Enjoy unconditioned outdoor exercise.'],
          sensitiveGroupAdvice: ['No precautions needed.'],
          outdoorActivityGuide: 'Ideal conditions for outdoor activity.',
          indoorProtectionGuide: 'Natural ventilation recommended.',
        },
        {
          aqiCategory: 'Moderate',
          minAqi: 51,
          maxAqi: 100,
          generalPublicAdvice: ['Acceptable air quality for most citizens.'],
          sensitiveGroupAdvice: ['Unusually sensitive individuals should consider reducing prolonged outdoor exertion.'],
          outdoorActivityGuide: 'Normal outdoor activities permitted.',
          indoorProtectionGuide: 'Keep indoor areas clean.',
        },
        {
          aqiCategory: 'Unhealthy for Sensitive Groups',
          minAqi: 101,
          maxAqi: 150,
          generalPublicAdvice: ['General public is less likely to be affected.'],
          sensitiveGroupAdvice: ['People with asthma or lung disease should limit outdoor exertion.'],
          outdoorActivityGuide: 'Take frequent breaks during outdoor activities.',
          indoorProtectionGuide: 'Run air purifiers in bedrooms.',
        },
        {
          aqiCategory: 'Unhealthy',
          minAqi: 151,
          maxAqi: 200,
          generalPublicAdvice: ['Everyone may begin to experience health effects.'],
          sensitiveGroupAdvice: ['Members of sensitive groups may experience more serious health effects.'],
          outdoorActivityGuide: 'Avoid strenuous outdoor activities.',
          indoorProtectionGuide: 'Keep windows closed and run HEPA filtration.',
        },
        {
          aqiCategory: 'Very Unhealthy',
          minAqi: 201,
          maxAqi: 300,
          generalPublicAdvice: ['Health alert: everyone may experience more serious health effects.'],
          sensitiveGroupAdvice: ['Significant aggravation of heart or lung disease.'],
          outdoorActivityGuide: 'Wear N95/FFP2 masks outdoors.',
          indoorProtectionGuide: 'Continuous air purification mandatory.',
        },
        {
          aqiCategory: 'Hazardous',
          minAqi: 301,
          maxAqi: 500,
          generalPublicAdvice: ['Health warnings of emergency conditions. Entire population affected.'],
          sensitiveGroupAdvice: ['Remain strictly indoors in air-filtered spaces.'],
          outdoorActivityGuide: 'Avoid all outdoor exposure.',
          indoorProtectionGuide: 'Seal room leaks and run multiple purifiers.',
        },
      ]);
      logger.info('[Seed] Health advice matrix seeded.');
    }

    logger.info('[Seed] Database initialization check complete.');
  } catch (error) {
    logger.error('[Seed] Database seed error:', error);
  }
}
