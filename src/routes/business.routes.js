import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import {
  createBusiness, listBusinesses, createLocation, listLocationsByBusiness
} from '../controllers/business.controller.js';

const router = Router();
router.post('/', auth, createBusiness);
router.get('/', auth, listBusinesses);
router.post('/:businessId/locations', auth, createLocation);
router.get('/:businessId/locations', auth, listLocationsByBusiness);

export default router;
