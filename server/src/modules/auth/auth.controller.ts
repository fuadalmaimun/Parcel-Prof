/**
 * Auth endpoints. Each one reads the request, asks the service to
 * do the work, and sends back a standard reply.
 */
import type { RequestHandler } from 'express';
import AppError from '../../errors/AppError.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';
import { authService } from './auth.service.js';
import User from '../users/user.model.js';

const requireFields = (body: Record<string, unknown>, fields: string[]) => {
  for (const f of fields) {
    if (!body[f] || typeof body[f] !== 'string' || !(body[f] as string).trim()) {
      throw new AppError(400, `${f} is required`);
    }
  }
};

export const register: RequestHandler = catchAsync(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'password', 'phone']);
  const { name, email, password, phone, role, branch } = req.body as {
    name: string;
    email: string;
    password: string;
    phone: string;
    role?: string;
    branch?: string;
  };
  if (password.length < 6) {
    throw new AppError(400, 'Password must be at least 6 characters');
  }
  const result = await authService.register({
    name,
    email,
    password,
    phone,
    role,
    branch,
  });
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Account created successfully',
    data: result,
  });
});

export const login: RequestHandler = catchAsync(async (req, res) => {
  requireFields(req.body, ['email', 'password']);
  const { email, password } = req.body as { email: string; password: string };
  const result = await authService.login(email, password);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Logged in successfully',
    data: result,
  });
});

export const googleLogin: RequestHandler = catchAsync(async (req, res) => {
  const { idToken } = req.body as { idToken?: string };
  if (!idToken) throw new AppError(400, 'Google ID token is required');
  const result = await authService.googleLogin(idToken);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Logged in with Google successfully',
    data: result,
  });
});

export const forgotPassword: RequestHandler = catchAsync(async (req, res) => {
  const { email } = req.body as { email?: string };
  if (!email) throw new AppError(400, 'Email is required');
  const { resetToken } = await authService.forgotPassword(email);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message:
      'If an account exists for this email, a password reset link has been sent',
    data: { resetToken },
  });
});

export const resetPassword: RequestHandler = catchAsync(async (req, res) => {
  requireFields(req.body, ['token', 'newPassword']);
  const { token, newPassword } = req.body as {
    token: string;
    newPassword: string;
  };
  if (newPassword.length < 6) {
    throw new AppError(400, 'Password must be at least 6 characters');
  }
  const result = await authService.resetPassword(token, newPassword);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Password reset successfully',
    data: result,
  });
});

export const getMe: RequestHandler = catchAsync(async (req, res) => {
  const user = await User.findById(req.user?.id).select('-password');
  if (!user) throw new AppError(404, 'User not found');
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Profile retrieved successfully',
    data: authService.toPublicUser(user),
  });
});
