import { Router } from 'express';
import { getLiveAqi, getAqiHistory, ingestTelemetry } from '../controllers/aqi.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.get('/live', getLiveAqi);
router.get('/history', getAqiHistory);
router.post('/telemetry', authenticateJwt, authorizeRoles('admin', 'authority'), ingestTelemetry);

export const aqiRoutes = router;
