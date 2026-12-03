/**
 * The central route registry (tutorial 1 pattern). Every module's
 * routes are listed here once, and app.ts mounts this whole list
 * under /api/v1.
 */
import { Router } from 'express';
import { AuthRoutes } from '../modules/auth.route.js';
import { UserRoutes } from '../modules/users.route.js';
import { BranchRoutes } from '../modules/branches.route.js';
import { ParcelRoutes } from '../modules/parcels.route.js';
import { PaymentRoutes } from '../modules/payments.route.js';
import { AdminRoutes } from '../modules/admin.route.js';

const router = Router();

const moduleRoutes = [
  { path: '/auth', route: AuthRoutes },
  { path: '/users', route: UserRoutes },
  { path: '/branches', route: BranchRoutes },
  { path: '/parcels', route: ParcelRoutes },
  { path: '/payments', route: PaymentRoutes },
  { path: '/admin', route: AdminRoutes },
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
