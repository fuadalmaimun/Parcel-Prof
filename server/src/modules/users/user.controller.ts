/**
 * User endpoints — a thin layer over the user service.
 */
import type { RequestHandler } from 'express';
import AppError from '../../errors/AppError.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';
import { userService } from './user.service.js';
import type { UserRole, UserStatus } from './user.interface.js';

export const listUsers: RequestHandler = catchAsync(async (req, res) => {
  const users = await userService.listUsers(req.query as Record<string, string>);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Users retrieved successfully',
    data: users,
  });
});

export const getUser: RequestHandler = catchAsync(async (req, res) => {
  const user = await userService.getUserById((req.params.id as string));
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'User retrieved successfully',
    data: user,
  });
});

export const createStaff: RequestHandler = catchAsync(async (req, res) => {
  const { name, email, password, phone, role, branch } = req.body as {
    name: string;
    email: string;
    password: string;
    phone: string;
    role: UserRole;
    branch?: string;
  };
  if (!name || !email || !password || !phone || !role) {
    throw new AppError(400, 'name, email, password, phone and role are required');
  }
  if (password.length < 6) {
    throw new AppError(400, 'Password must be at least 6 characters');
  }
  const user = await userService.createStaff({ name, email, password, phone, role, branch });
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Staff account created successfully',
    data: user,
  });
});

export const updateOwnProfile: RequestHandler = catchAsync(async (req, res) => {
  const { name, phone, photo } = req.body as {
    name?: string;
    phone?: string;
    photo?: string;
  };
  const user = await userService.updateOwnProfile(req.user!.id, { name, phone, photo });
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Profile updated successfully',
    data: user,
  });
});

export const updateUserStatus: RequestHandler = catchAsync(async (req, res) => {
  const { status } = req.body as { status: UserStatus };
  const user = await userService.updateUserStatus((req.params.id as string), status);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'User status updated successfully',
    data: user,
  });
});

export const assignBranch: RequestHandler = catchAsync(async (req, res) => {
  const { branch } = req.body as { branch: string | null };
  const user = await userService.assignBranch((req.params.id as string), branch ?? null);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Operator branch updated successfully',
    data: user,
  });
});
