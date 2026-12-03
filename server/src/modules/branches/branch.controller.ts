/**
 * Branch endpoints — a thin layer over the branch service.
 */
import type { RequestHandler } from 'express';
import AppError from '../../errors/AppError.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';
import { branchService } from './branch.service.js';

export const listBranches: RequestHandler = catchAsync(async (req, res) => {
  const branches = await branchService.listBranches(
    req.query as Record<string, string>,
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Branches retrieved successfully',
    data: branches,
  });
});

export const getBranch: RequestHandler = catchAsync(async (req, res) => {
  const branch = await branchService.getBranch((req.params.id as string));
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Branch retrieved successfully',
    data: branch,
  });
});

export const createBranch: RequestHandler = catchAsync(async (req, res) => {
  const { code, name, district, division, address, area } = req.body as Record<
    string,
    string
  >;
  if (!code || !name || !district || !division || !address || !area) {
    throw new AppError(
      400,
      'code, name, district, division, address and area are required',
    );
  }
  const branch = await branchService.createBranch({
    code,
    name,
    district,
    division,
    address,
    area,
  });
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Branch created successfully',
    data: branch,
  });
});

export const updateBranch: RequestHandler = catchAsync(async (req, res) => {
  const branch = await branchService.updateBranch((req.params.id as string), req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Branch updated successfully',
    data: branch,
  });
});

export const deleteBranch: RequestHandler = catchAsync(async (req, res) => {
  const branch = await branchService.deleteBranch((req.params.id as string));
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Branch deleted successfully',
    data: branch,
  });
});
