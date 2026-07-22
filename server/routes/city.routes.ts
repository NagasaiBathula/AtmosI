import { Router } from 'express';
import { getCities, getCityByName, createCity } from '../controllers/city.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.get('/', getCities);
router.get('/:name', getCityByName);
router.post('/', authenticateJwt, authorizeRoles('admin'), createCity);

export const cityRoutes = router;
