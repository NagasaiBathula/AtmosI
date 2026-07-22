import { Router } from 'express';
import { get24HourForecast, get7DayForecast } from '../controllers/forecast.controller';

const router = Router();

router.get('/24h', get24HourForecast);
router.get('/7day', get7DayForecast);

export const forecastRoutes = router;
