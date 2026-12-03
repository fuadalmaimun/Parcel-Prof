/**
 * Parcel endpoints — a thin layer over the parcel service. The
 * transition() helper builds one small handler per status move
 * (receive, send, deliver, fail, retry).
 */
import type { RequestHandler } from 'express';
import AppError from '../../errors/AppError.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';
import { parcelService } from './parcel.service.js';
import type { ParcelStatus } from './parcel.interface.js';

export const getFee: RequestHandler = catchAsync(async (req, res) => {
  const { from, to, weight } = req.query as Record<string, string>;
  if (!from || !to || !weight) {
    throw new AppError(400, 'from, to and weight query params are required');
  }
  const fee = await parcelService.calculateFee(from, to, Number(weight));
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Delivery fee calculated successfully',
    data: fee,
  });
});

export const trackParcel: RequestHandler = catchAsync(async (req, res) => {
  const result = await parcelService.trackParcel((req.params.trackingId as string));
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Parcel tracking retrieved successfully',
    data: result,
  });
});

export const createParcel: RequestHandler = catchAsync(async (req, res) => {
  const body = req.body as Record<string, unknown>;
  for (const f of [
    'receiverName',
    'receiverPhone',
    'receiverAddress',
    'originBranch',
    'destinationBranch',
    'weight',
    'paymentType',
  ]) {
    if (body[f] === undefined || body[f] === '') {
      throw new AppError(400, `${f} is required`);
    }
  }
  if (!['prepaid', 'cod'].includes(body.paymentType as string)) {
    throw new AppError(400, 'paymentType must be prepaid or cod');
  }
  const result = await parcelService.createParcel(req.user!.id, {
    receiverName: body.receiverName as string,
    receiverPhone: body.receiverPhone as string,
    receiverAddress: body.receiverAddress as string,
    originBranch: body.originBranch as string,
    destinationBranch: body.destinationBranch as string,
    weight: Number(body.weight),
    description: body.description as string | undefined,
    paymentType: body.paymentType as 'prepaid' | 'cod',
    productAmount: Number(body.productAmount ?? 0),
  });
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Parcel booked successfully',
    data: result,
  });
});

export const listParcels: RequestHandler = catchAsync(async (req, res) => {
  const parcels = await parcelService.listParcels(
    req.user!,
    req.query as Record<string, string>,
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Parcels retrieved successfully',
    data: parcels,
  });
});

export const getParcel: RequestHandler = catchAsync(async (req, res) => {
  const parcel = await parcelService.getParcelById((req.params.id as string), req.user!);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Parcel retrieved successfully',
    data: parcel,
  });
});

export const operatorStats: RequestHandler = catchAsync(async (req, res) => {
  const stats = await parcelService.operatorStats(req.user!);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Operator stats retrieved successfully',
    data: stats,
  });
});

const transition =
  (target: ParcelStatus): RequestHandler =>
  catchAsync(async (req, res) => {
    // req.body may be empty for a plain POST with no body — default to {}
    // so destructuring never crashes (see the safety net in app.ts).
    const { note, codCollected } = (req.body ?? {}) as {
      note?: string;
      codCollected?: number;
    };
    const parcel = await parcelService.transitionParcel(
      (req.params.id as string),
      req.user!,
      target,
      { note, codCollected },
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: `Parcel moved to ${target}`,
      data: parcel,
    });
  });

export const receiveAtOrigin = transition('received_at_origin');
export const sendInTransit = transition('in_transit');
export const receiveAtDestination = transition('received_at_destination');
export const outForDelivery = transition('out_for_delivery');
export const deliverParcel = transition('delivered');
export const failParcel = transition('failed');
export const retryParcel = transition('out_for_delivery');

export const cancelParcel: RequestHandler = catchAsync(async (req, res) => {
  const { note } = (req.body ?? {}) as { note?: string };
  const parcel = await parcelService.cancelParcel((req.params.id as string), req.user!, note);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Parcel cancelled successfully',
    data: parcel,
  });
});
