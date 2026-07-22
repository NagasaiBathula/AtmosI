import { Router } from 'express';
import { healthRouter } from './health.routes';
import { authRoutes } from './auth.routes';
import { userRoutes } from './user.routes';
import { cityRoutes } from './city.routes';
import { aqiRoutes } from './aqi.routes';
import { weatherRoutes } from './weather.routes';
import { forecastRoutes } from './forecast.routes';
import { hotspotRoutes } from './hotspot.routes';
import { alertRoutes } from './alert.routes';
import { reportRoutes } from './report.routes';
import { notificationRoutes } from './notification.routes';
import { settingsRoutes } from './settings.routes';
import { aiRoutes } from './ai.routes';
import { searchRoutes } from './search.routes';
import { docsRoutes } from './docs.routes';

const masterApiRouter = Router();

masterApiRouter.use('/health', healthRouter);
masterApiRouter.use('/auth', authRoutes);
masterApiRouter.use('/users', userRoutes);
masterApiRouter.use('/cities', cityRoutes);
masterApiRouter.use('/aqi', aqiRoutes);
masterApiRouter.use('/weather', weatherRoutes);
masterApiRouter.use('/forecast', forecastRoutes);
masterApiRouter.use('/hotspots', hotspotRoutes);
masterApiRouter.use('/alerts', alertRoutes);
masterApiRouter.use('/reports', reportRoutes);
masterApiRouter.use('/notifications', notificationRoutes);
masterApiRouter.use('/settings', settingsRoutes);
masterApiRouter.use('/ai', aiRoutes);
masterApiRouter.use('/search', searchRoutes);
masterApiRouter.use('/docs', docsRoutes);

export { masterApiRouter };
