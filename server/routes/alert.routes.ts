import { Router } from 'express';
import { getActiveAlerts, broadcastAlert } from '../controllers/alert.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.get('/', getActiveAlerts);
router.post('/broadcast', authenticateJwt, authorizeRoles('authority', 'admin'), broadcastAlert);

export const alertRoutes = router;
