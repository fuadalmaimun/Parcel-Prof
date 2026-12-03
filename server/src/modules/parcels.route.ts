/**
 * Parcel routes: the public fee calculator and public tracking,
 * plus the protected booking, operator and admin routes.
 */
import { Router } from 'express';
import { authorize, protect } from '../middlewares/auth.js';
import {
  cancelParcel,
  createParcel,
  deliverParcel,
  failParcel,
  getFee,
  getParcel,
  listParcels,
  operatorStats,
  outForDelivery,
  receiveAtDestination,
  receiveAtOrigin,
  retryParcel,
  sendInTransit,
  trackParcel,
} from './parcels/parcel.controller.js';

const router = Router();

// Public
router.get('/fee', getFee);
router.get('/track/:trackingId', trackParcel);

// Customer booking
router.post('/', protect, authorize('customer'), createParcel);

// Operator dashboard + transitions
router.get('/operator/stats', protect, authorize('operator'), operatorStats);
router.post('/:id/receive-origin', protect, authorize('operator'), receiveAtOrigin);
router.post('/:id/send', protect, authorize('operator'), sendInTransit);
router.post('/:id/receive-destination', protect, authorize('operator'), receiveAtDestination);
router.post('/:id/out-for-delivery', protect, authorize('operator'), outForDelivery);
router.post('/:id/deliver', protect, authorize('operator'), deliverParcel);
router.post('/:id/fail', protect, authorize('operator'), failParcel);
router.post('/:id/retry', protect, authorize('operator'), retryParcel);

// Shared (role + ownership enforced in the service)
router.get('/', protect, listParcels);
router.get('/:id', protect, getParcel);
router.patch(
  '/:id/cancel',
  protect,
  authorize('customer', 'admin'),
  cancelParcel,
);

export const ParcelRoutes = router;
