/**
 * Payment logic: start an SSLCommerz payment, handle its callbacks
 * with gateway validation, the demo simulate-success shortcut,
 * and retry for failed or cancelled payments.
 */
import AppError from '../../errors/AppError.js';
import { env } from '../../config/env.js';
import Payment from './payment.model.js';
import Parcel from '../parcels/parcel.model.js';
import Branch from '../branches/branch.model.js';
import User from '../users/user.model.js';
import type { IPayment } from './payment.interface.js';

const sandbox = env.SSLCZ_SANDBOX;
const INIT_URL = sandbox
  ? 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php'
  : 'https://securepay.sslcommerz.com/gwprocess/v4/api.php';
const VALIDATE_URL = sandbox
  ? 'https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php'
  : 'https://securepay.sslcommerz.com/validator/api/validationserverAPI.php';

const loadOwnedPayment = async (paymentId: string, userId: string) => {
  const payment = await Payment.findById(paymentId).populate(
    'parcel',
    'trackingId status paymentType deliveryCharge productAmount',
  );
  if (!payment) throw new AppError(404, 'Payment not found');
  if (String(payment.user) !== userId) {
    throw new AppError(403, 'This payment does not belong to you');
  }
  return payment;
};

/**
 * Start an SSLCommerz payment. Idempotent: an already-paid parcel can
 * never be charged twice — init refuses when the payment is paid.
 */
const initPayment = async (paymentId: string, userId: string) => {
  const payment = await loadOwnedPayment(paymentId, userId);
  if (payment.status === 'paid') {
    throw new AppError(400, 'This payment is already paid');
  }
  if (payment.status === 'cancelled') {
    throw new AppError(400, 'This payment was cancelled — retry it to pay again');
  }
  if (payment.gateway !== 'sslcommerz') {
    throw new AppError(400, 'COD payments are collected in cash at delivery');
  }
  const parcel = await Parcel.findById(payment.parcel);
  if (!parcel) throw new AppError(404, 'Parcel not found');
  if (parcel.status === 'cancelled') {
    throw new AppError(400, 'The parcel was cancelled — it cannot be paid');
  }
  // The gateway needs the real customer details and the receiver's
  // (shipping) details — all of them are required fields, and the sandbox
  // rejects the request when any is missing (e.g. 'ship_name' is missing).
  const payer = await User.findById(payment.user).select('name email phone');
  if (!payer) throw new AppError(404, 'Payer not found');
  const destBranch = await Branch.findById(parcel.destinationBranch);

  const base = env.APP_BASE_URL.replace(/\/$/, '');
  const body = new URLSearchParams({
    store_id: env.SSLCZ_STORE_ID,
    store_passwd: env.SSLCZ_STORE_PASSWD,
    total_amount: String(payment.amount),
    currency: 'BDT',
    tran_id: payment.tranId,
    success_url: `${base}/api/v1/payments/callback/success`,
    fail_url: `${base}/api/v1/payments/callback/fail`,
    cancel_url: `${base}/api/v1/payments/callback/cancel`,
    ipn_url: `${base}/api/v1/payments/callback/ipn`,
    cus_name: payer.name,
    cus_email: payer.email,
    cus_phone: payer.phone,
    cus_add1: 'Dhaka',
    cus_city: 'Dhaka',
    cus_postcode: '1000',
    cus_country: 'Bangladesh',
    ship_name: parcel.receiverName,
    ship_add1: parcel.receiverAddress,
    ship_city: destBranch?.district ?? 'Dhaka',
    ship_postcode: '1000',
    ship_country: 'Bangladesh',
    shipping_method: 'Courier',
    product_name: `Parcel ${parcel.trackingId}`,
    product_category: 'Courier',
    product_profile: 'general',
  });

  let gw: {
    status?: string;
    GatewayPageURL?: string;
    sessionkey?: string;
    failedreason?: string;
  };
  try {
    const res = await fetch(INIT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    gw = (await res.json()) as typeof gw;
  } catch {
    throw new AppError(502, 'Payment gateway is unreachable — try again later');
  }
  if (gw.status !== 'SUCCESS' || !gw.GatewayPageURL) {
    throw new AppError(
      502,
      `Payment gateway rejected the request: ${gw.failedreason ?? 'unknown error'}`,
    );
  }
  payment.gatewayResponse = { ...(gw as unknown as Record<string, unknown>) };
  await payment.save();
  return {
    gatewayUrl: gw.GatewayPageURL,
    sessionkey: gw.sessionkey,
    tranId: payment.tranId,
    amount: payment.amount,
  };
};

/** Validate a gateway callback against SSLCommerz's validation API. */
const validateWithGateway = async (
  valId: string,
): Promise<{ valid: boolean; tranId?: string; amount?: number }> => {
  const url =
    `${VALIDATE_URL}?val_id=${encodeURIComponent(valId)}` +
    `&store_id=${encodeURIComponent(env.SSLCZ_STORE_ID)}` +
    `&store_passwd=${encodeURIComponent(env.SSLCZ_STORE_PASSWD)}&v=1&format=json`;
  try {
    const res = await fetch(url);
    const data = (await res.json()) as {
      status?: string;
      tran_id?: string;
      amount?: string;
    };
    const ok = data.status === 'VALID' || data.status === 'VALIDATED';
    return {
      valid: ok,
      tranId: data.tran_id,
      amount: data.amount ? Number(data.amount) : undefined,
    };
  } catch {
    return { valid: false };
  }
};

const markPaidByTranId = async (
  tranId: string,
  gatewayResponse: Record<string, unknown>,
): Promise<IPayment> => {
  const payment = await Payment.findOne({ tranId });
  if (!payment) throw new AppError(404, 'No payment found for this transaction');
  if (payment.status === 'paid') return payment; // idempotent
  if (payment.status === 'cancelled') {
    throw new AppError(400, 'This payment was cancelled');
  }
  payment.status = 'paid';
  payment.paidAt = new Date();
  payment.gatewayResponse = gatewayResponse;
  await payment.save();
  return payment;
};

const handleSuccess = async (body: Record<string, string>) => {
  const { val_id, tran_id } = body;
  if (!val_id || !tran_id) throw new AppError(400, 'Missing gateway callback data');
  const check = await validateWithGateway(val_id);
  if (!check.valid || check.tranId !== tran_id) {
    throw new AppError(400, 'Gateway validation failed for this payment');
  }
  const payment = await Payment.findOne({ tranId: tran_id });
  if (payment && check.amount !== undefined && check.amount !== payment.amount) {
    throw new AppError(400, 'Gateway amount does not match the payment');
  }
  return markPaidByTranId(tran_id, body);
};

const handleFail = async (body: Record<string, string>) => {
  const payment = await Payment.findOne({ tranId: body.tran_id });
  if (!payment) throw new AppError(404, 'No payment found for this transaction');
  if (payment.status === 'pending') {
    payment.status = 'failed';
    payment.gatewayResponse = body;
    await payment.save();
  }
  return payment;
};

const handleCancel = async (body: Record<string, string>) => {
  const payment = await Payment.findOne({ tranId: body.tran_id });
  if (!payment) throw new AppError(404, 'No payment found for this transaction');
  if (payment.status === 'pending') {
    payment.status = 'cancelled';
    payment.gatewayResponse = body;
    await payment.save();
  }
  return payment;
};

/** IPN uses the same validation as the success callback. */
const handleIpn = handleSuccess;

/**
 * Demo-only shortcut: marks a pending SSLCommerz payment as paid without
 * going through the gateway. Enabled only when ALLOW_PAYMENT_SIMULATION is
 * true and NODE_ENV is not production. Never use in production — the real
 * path is success/fail/cancel/IPN with gateway validation above.
 */
const simulateSuccess = async (paymentId: string, userId: string) => {
  if (!env.ALLOW_PAYMENT_SIMULATION || env.NODE_ENV === 'production') {
    throw new AppError(
      403,
      'Payment simulation is disabled — use the real SSLCommerz flow',
    );
  }
  const payment = await loadOwnedPayment(paymentId, userId);
  if (payment.status === 'paid') return payment;
  if (payment.gateway !== 'sslcommerz') {
    throw new AppError(400, 'Only online (SSLCommerz) payments can be simulated');
  }
  payment.status = 'paid';
  payment.paidAt = new Date();
  payment.gatewayResponse = {
    simulated: true,
    note: 'Demo simulation only — not a real gateway payment',
  };
  await payment.save();
  return payment;
};

/**
 * A failed or unfinished payment leaves the booking payable again: create a
 * fresh pending payment (new tranId) for the same parcel and amount.
 */
const retryPayment = async (paymentId: string, userId: string) => {
  const old = await loadOwnedPayment(paymentId, userId);
  if (!['failed', 'cancelled'].includes(old.status)) {
    throw new AppError(400, 'Only a failed or cancelled payment can be retried');
  }
  const parcel = await Parcel.findById(old.parcel);
  if (!parcel) throw new AppError(404, 'Parcel not found');
  if (['cancelled', 'delivered'].includes(parcel.status)) {
    throw new AppError(400, 'This parcel can no longer be paid');
  }
  const payment = await Payment.create({
    parcel: old.parcel,
    user: old.user,
    gateway: old.gateway,
    tranId: `PP${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`,
    amount: old.amount,
    status: 'pending',
  });
  return payment;
};

const getMyPayments = async (userId: string) =>
  Payment.find({ user: userId })
    .populate('parcel', 'trackingId status paymentType')
    .sort({ createdAt: -1 })
    .limit(200);

const getAllPayments = async (query: { status?: string; q?: string }) => {
  const filter: Record<string, unknown> = {};
  if (query.status) filter.status = query.status;
  if (query.q) filter.tranId = new RegExp(query.q, 'i');
  return Payment.find(filter)
    .populate('parcel', 'trackingId status paymentType')
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .limit(200);
};

const getPaymentById = async (id: string, user: { id: string; role: string }) => {
  const payment = await Payment.findById(id)
    .populate('parcel', 'trackingId status paymentType')
    .populate('user', 'name email');
  if (!payment) throw new AppError(404, 'Payment not found');
  if (user.role !== 'admin' && String(payment.user) !== user.id) {
    throw new AppError(403, 'This payment does not belong to you');
  }
  return payment;
};

export const paymentService = {
  initPayment,
  handleSuccess,
  handleFail,
  handleCancel,
  handleIpn,
  simulateSuccess,
  retryPayment,
  getMyPayments,
  getAllPayments,
  getPaymentById,
};
