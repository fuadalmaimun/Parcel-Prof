/**
 * Payment endpoints — a thin layer over the payment service.
 */
import type { RequestHandler } from 'express';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';
import { paymentService } from './payment.service.js';

export const initPayment: RequestHandler = catchAsync(async (req, res) => {
  const result = await paymentService.initPayment((req.params.id as string), req.user!.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payment initiated — redirect the customer to the gateway URL',
    data: result,
  });
});

export const simulateSuccess: RequestHandler = catchAsync(async (req, res) => {
  const payment = await paymentService.simulateSuccess((req.params.id as string), req.user!.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payment marked as paid (demo simulation)',
    data: payment,
  });
});

export const retryPayment: RequestHandler = catchAsync(async (req, res) => {
  const payment = await paymentService.retryPayment((req.params.id as string), req.user!.id);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'A new payable payment was created for this parcel',
    data: payment,
  });
});

const callbackResponse = (message: string): RequestHandler =>
  catchAsync(async (req, res) => {
    const payment = await paymentService.handleSuccess(
      req.body as Record<string, string>,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message,
      data: payment,
    });
  });

export const gatewaySuccess = callbackResponse('Payment confirmed by gateway');
export const gatewayIpn = callbackResponse('IPN processed');

export const gatewayFail: RequestHandler = catchAsync(async (req, res) => {
  const payment = await paymentService.handleFail(
    req.body as Record<string, string>,
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payment marked as failed',
    data: payment,
  });
});

export const gatewayCancel: RequestHandler = catchAsync(async (req, res) => {
  const payment = await paymentService.handleCancel(
    req.body as Record<string, string>,
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payment marked as cancelled',
    data: payment,
  });
});

export const getMyPayments: RequestHandler = catchAsync(async (req, res) => {
  const payments = await paymentService.getMyPayments(req.user!.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payments retrieved successfully',
    data: payments,
  });
});

export const getAllPayments: RequestHandler = catchAsync(async (req, res) => {
  const payments = await paymentService.getAllPayments(
    req.query as Record<string, string>,
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payments retrieved successfully',
    data: payments,
  });
});

export const getPayment: RequestHandler = catchAsync(async (req, res) => {
  const payment = await paymentService.getPaymentById((req.params.id as string), req.user!);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Payment retrieved successfully',
    data: payment,
  });
});
