import { Router } from 'express';
import { getReports, submitReport, updateReportStatus } from '../controllers/report.controller';
import { authenticateJwt } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';

const router = Router();

router.get('/', getReports);
router.post('/', authenticateJwt, submitReport);
router.patch('/:id/status', authenticateJwt, authorizeRoles('authority', 'admin'), updateReportStatus);

export const reportRoutes = router;
