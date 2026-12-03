/**
 * Admin dashboard endpoints. A controller only talks to the service
 * and sends the reply — it holds no business logic itself.
 */
import type { RequestHandler } from 'express';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';
import { adminService } from './admin.service.js';

export const getStats: RequestHandler = catchAsync(async (_req, res) => {
  const stats = await adminService.getStats();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Admin stats retrieved successfully',
    data: stats,
  });
});
