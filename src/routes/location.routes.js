import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { getLocation, updateLocation, getStats, listFeedback } from '../controllers/location.controller.js';

const router = Router();
router.get('/:locationId', auth, getLocation);
router.patch('/:locationId', auth, updateLocation);
router.get('/:locationId/stats', auth, getStats);
router.get('/:locationId/feedback', auth, listFeedback);

export default router;
