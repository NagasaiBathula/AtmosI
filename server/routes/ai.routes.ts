import { Router } from 'express';
import { handleAiCopilotQuery } from '../controllers/ai.controller';
import { aiCopilotLimiter } from '../middleware/rateLimiter.middleware';

const router = Router();

router.post('/analyze', aiCopilotLimiter, handleAiCopilotQuery);

export const aiRoutes = router;
