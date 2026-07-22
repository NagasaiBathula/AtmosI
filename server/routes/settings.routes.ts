import { Router } from 'express';
import { getSystemSettings, updateSystemSettings } from '../controllers/settings.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.use(authenticateJwt, authorizeRoles('admin'));

router.get('/', getSystemSettings);
router.put('/', updateSystemSettings);

export const settingsRoutes = router;
