/**
 * Payment routes: customer payment actions, plus the public
 * SSLCommerz callbacks (success / fail / cancel / IPN).
 */
import { Router } from 'express';
import { authorize, protect } from '../middlewares/auth.js';
import {
  gatewayCancel,
  gatewayFail,
  gatewayIpn,
  gatewaySuccess,
  getAllPayments,
  getMyPayments,
  getPayment,
  initPayment,
  retryPayment,
  simulateSuccess,
} from './payments/payment.controller.js';

const router = Router();

// SSLCommerz gateway callbacks (public — the gateway posts here).
router.post('/callback/success', gatewaySuccess);
router.post('/callback/fail', gatewayFail);
router.post('/callback/cancel', gatewayCancel);
router.post('/callback/ipn', gatewayIpn);

// Customer payments
router.post('/:id/init', protect, authorize('customer'), initPayment);
router.post('/:id/retry', protect, authorize('customer'), retryPayment);
router.post(
  '/:id/simulate-success',
  protect,
  authorize('customer'),
  simulateSuccess,
);
router.get('/my', protect, authorize('customer'), getMyPayments);

// Admin
router.get('/', protect, authorize('admin'), getAllPayments);
router.get('/:id', protect, getPayment);

export const PaymentRoutes = router;
