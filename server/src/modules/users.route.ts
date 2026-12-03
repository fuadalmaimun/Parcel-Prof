/**
 * User routes. Only admins can list users, create operators or
 * admins, or change a user's status.
 */
import { Router } from 'express';
import { authorize, protect } from '../middlewares/auth.js';
import {
  assignBranch,
  createStaff,
  getUser,
  listUsers,
  updateOwnProfile,
  updateUserStatus,
} from './users/user.controller.js';

const router = Router();

router.get('/me', protect, async (req, res, next) => {
  // Reuse the admin getUser handler for the caller's own profile.
  req.params.id = req.user!.id;
  return getUser(req, res, next);
});
router.patch('/me', protect, updateOwnProfile);

router.use(protect, authorize('admin'));
router.get('/', listUsers);
router.post('/operators', createStaff);
router.get('/:id', getUser);
router.patch('/:id/status', updateUserStatus);
router.patch('/:id/branch', assignBranch);

export const UserRoutes = router;
