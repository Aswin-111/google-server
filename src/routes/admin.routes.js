import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { isAdmin } from '../middleware/isAdmin.js';
import { listBusinessesAdmin, setBusinessActive, suspendUser } from '../controllers/admin.controller.js';

const router = Router();
router.get('/businesses', auth, isAdmin, listBusinessesAdmin);
router.patch('/businesses/:businessId/active', auth, isAdmin, setBusinessActive);
router.patch('/users/:userId/status', auth, isAdmin, suspendUser);

export default router;
