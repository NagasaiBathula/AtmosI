import { Router } from 'express';
import { getAllUsers, updateUserRole, updateProfile } from '../controllers/user.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.use(authenticateJwt);

router.get('/', authorizeRoles('admin'), getAllUsers);
router.patch('/:id/role', authorizeRoles('admin'), updateUserRole);
router.put('/profile', updateProfile);

export const userRoutes = router;
