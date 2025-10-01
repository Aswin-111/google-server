import { Router } from 'express';
import { getPublicConfig, submitRating } from '../controllers/public.controller.js';

const router = Router();
router.get('/:slug', getPublicConfig);      // fetch public page config
router.post('/:slug/rate', submitRating);   // handle rating logic

export default router;
