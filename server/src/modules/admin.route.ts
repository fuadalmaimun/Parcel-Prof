/**
 * Routes for the admin dashboard stats. Every route here needs a
 * logged-in admin (protect + allowRoles).
 */
import { Router } from 'express';
import { authorize, protect } from '../middlewares/auth.js';
import { getStats } from './admin/admin.controller.js';

const router = Router();

router.get('/stats', protect, authorize('admin'), getStats);

export const AdminRoutes = router;
