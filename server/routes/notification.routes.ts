import { Router } from 'express';
import { getNotifications } from '../controllers/notification.controller';
import { authenticateJwt } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticateJwt, getNotifications);

export const notificationRoutes = router;
