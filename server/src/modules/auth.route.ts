/**
 * Public auth routes: register, login, Google login, and
 * forgot / reset password. No login needed to reach these.
 */
import { Router } from 'express';
import { protect } from '../middlewares/auth.js';
import {
  forgotPassword,
  getMe,
  googleLogin,
  login,
  register,
  resetPassword,
} from './auth/auth.controller.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);

export const AuthRoutes = router;
