import { Router } from 'express';
import { getHotspots, createHotspot } from '../controllers/hotspot.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.get('/', getHotspots);
router.post('/', authenticateJwt, authorizeRoles('admin', 'authority'), createHotspot);

export const hotspotRoutes = router;
