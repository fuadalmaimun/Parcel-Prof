/**
 * Parcel business logic: fee calculation, booking, public tracking
 * (no private data), listing with branch scoping for operators,
 * status moves with the rules, and the cancel rules.
 */
import AppError from '../../errors/AppError.js';
import type { AuthUser } from '../../middlewares/auth.js';
import Branch from '../branches/branch.model.js';
import Parcel from './parcel.model.js';
import Payment from '../payments/payment.model.js';
import type { IParcel, ParcelStatus } from './parcel.interface.js';
import { calculateDeliveryCharge, codAmountDue } from './parcel.fee.js';

const TERMINAL: ParcelStatus[] = ['delivered', 'cancelled'];

const generateTrackingId = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 8; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `PP-${suffix}`;
};

const sameBranch = (parcel: IParcel): boolean =>
  String(parcel.originBranch) === String(parcel.destinationBranch);

const populateParcel = (
  // Accepts both find() and findById() queries.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  query: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any =>
  query
    .populate('sender', 'name email phone')
    .populate('originBranch', 'code name district division area')
    .populate('destinationBranch', 'code name district division area')
    .populate('statusHistory.branch', 'code name area')
    .populate('statusHistory.by', 'name role');

/** Branch scope: operators see ONLY parcels their branch is involved in. */
const scopeFilter = (user: AuthUser): Record<string, unknown> => {
  if (user.role === 'admin') return {};
  if (user.role === 'customer') return { sender: user.id };
  if (!user.branch) {
    throw new AppError(400, 'You are not assigned to a branch');
  }
  return {
    $or: [{ originBranch: user.branch }, { destinationBranch: user.branch }],
  };
};

const assertParcelAccess = (parcel: IParcel, user: AuthUser): void => {
  if (user.role === 'admin') return;
  if (user.role === 'customer') {
    if (String(parcel.sender) !== user.id) {
      throw new AppError(403, 'This parcel does not belong to you');
    }
    return;
  }
  if (!user.branch) throw new AppError(400, 'You are not assigned to a branch');
  const involved =
    String(parcel.originBranch) === user.branch ||
    String(parcel.destinationBranch) === user.branch;
  if (!involved) {
    throw new AppError(403, 'This parcel is not handled by your branch');
  }
};

const calculateFee = async (
  fromId: string,
  toId: string,
  weight: number,
) => {
  if (!weight || Number.isNaN(weight) || weight <= 0) {
    throw new AppError(400, 'weight must be a positive number');
  }
  const from = await Branch.findById(fromId);
  const to = await Branch.findById(toId);
  if (!from || !to) throw new AppError(404, 'Origin or destination branch not found');
  const deliveryCharge = calculateDeliveryCharge(from.district, to.district, weight);
  const base = from.district.toLowerCase() === 'dhaka' && to.district.toLowerCase() === 'dhaka' ? 60 : 120;
  return {
    from: { id: String(from._id), code: from.code, district: from.district },
    to: { id: String(to._id), code: to.code, district: to.district },
    weight,
    baseCharge: base,
    extraKg: Math.max(0, Math.ceil(weight) - 1),
    deliveryCharge,
  };
};

const createParcel = async (
  customerId: string,
  data: {
    receiverName: string;
    receiverPhone: string;
    receiverAddress: string;
    originBranch: string;
    destinationBranch: string;
    weight: number;
    description?: string;
    paymentType: 'prepaid' | 'cod';
    productAmount?: number;
  },
) => {
  const origin = await Branch.findById(data.originBranch);
  const destination = await Branch.findById(data.destinationBranch);
  if (!origin || !destination) {
    throw new AppError(404, 'Origin or destination branch not found');
  }
  if (!origin.active || !destination.active) {
    throw new AppError(400, 'Origin and destination branches must be active');
  }
  if (data.paymentType === 'cod' && (!data.productAmount || data.productAmount <= 0)) {
    throw new AppError(400, 'COD parcels need a product amount greater than 0');
  }
  if (data.weight <= 0) throw new AppError(400, 'Weight must be positive');

  const deliveryCharge = calculateDeliveryCharge(
    origin.district,
    destination.district,
    data.weight,
  );

  let trackingId = generateTrackingId();
  for (let i = 0; i < 5; i++) {
    const clash = await Parcel.exists({ trackingId });
    if (!clash) break;
    trackingId = generateTrackingId();
  }

  const isDhakaToDhaka =
    origin.district.toLowerCase() === 'dhaka' &&
    destination.district.toLowerCase() === 'dhaka';
  const estimatedDeliveryDate = new Date(
    Date.now() + (isDhakaToDhaka ? 2 : 4) * 24 * 60 * 60 * 1000,
  );

  const parcel = await Parcel.create({
    trackingId,
    sender: customerId,
    receiverName: data.receiverName,
    receiverPhone: data.receiverPhone,
    receiverAddress: data.receiverAddress,
    originBranch: origin._id,
    destinationBranch: destination._id,
    weight: data.weight,
    description: data.description ?? '',
    paymentType: data.paymentType,
    productAmount: data.paymentType === 'cod' ? data.productAmount : 0,
    deliveryCharge,
    status: 'booked',
    statusHistory: [
      {
        status: 'booked',
        branch: origin._id,
        by: customerId,
        note: 'Parcel booked',
        at: new Date(),
      },
    ],
    estimatedDeliveryDate,
  });

  // A payment record is created with every booking so it stays payable.
  const isCod = data.paymentType === 'cod';
  const payment = await Payment.create({
    parcel: parcel._id,
    user: customerId,
    gateway: isCod ? 'cash' : 'sslcommerz',
    tranId: isCod
      ? `CASH-${trackingId}`
      : `PP${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`,
    amount: isCod
      ? codAmountDue(deliveryCharge, data.productAmount ?? 0)
      : deliveryCharge,
    status: 'pending',
  });

  const populated = await populateParcel(Parcel.findById(parcel._id)).exec();
  return { parcel: populated, payment };
};

const listParcels = async (
  user: AuthUser,
  query: { status?: string; q?: string; view?: string },
) => {
  let filter: Record<string, unknown> = scopeFilter(user);
  if (query.status) filter.status = query.status;
  if (query.q) {
    filter.trackingId = new RegExp(query.q.toUpperCase(), 'i');
  }
  if (user.role === 'operator' && query.view && user.branch) {
    const b = user.branch;
    const views: Record<string, Record<string, unknown>> = {
      'at-branch-now': {
        $or: [
          { originBranch: b, status: { $in: ['booked', 'received_at_origin'] } },
          {
            destinationBranch: b,
            status: { $in: ['received_at_destination', 'out_for_delivery', 'failed'] },
          },
        ],
      },
      incoming: { destinationBranch: b, status: 'in_transit' },
      'booked-here': { originBranch: b, status: 'booked' },
      'destined-here': {
        destinationBranch: b,
        status: { $nin: ['delivered', 'cancelled'] },
      },
    };
    if (!views[query.view]) throw new AppError(400, `Unknown view: ${query.view}`);
    // The view filter is already scoped to the operator's branch.
    filter = { ...filter, ...views[query.view] };
  }
  const parcels = await populateParcel(Parcel.find(filter))
    .sort({ createdAt: -1 })
    .limit(200);
  return parcels;
};

const getParcelById = async (id: string, user: AuthUser) => {
  // Check access against the raw document: sender/branches must still be
  // ObjectIds here, because populated documents cannot be compared directly
  // with the ids on the authenticated user.
  const parcel = await Parcel.findById(id);
  if (!parcel) throw new AppError(404, 'Parcel not found');
  assertParcelAccess(parcel, user);
  return populateParcel(Parcel.findById(id)).exec();
};

const operatorStats = async (user: AuthUser) => {
  if (!user.branch) throw new AppError(400, 'You are not assigned to a branch');
  const b = user.branch;
  const [atBranchNow, incoming, bookedHere, destinedHere, delivered, failed] =
    await Promise.all([
      Parcel.countDocuments({
        $or: [
          { originBranch: b, status: { $in: ['booked', 'received_at_origin'] } },
          {
            destinationBranch: b,
            status: { $in: ['received_at_destination', 'out_for_delivery', 'failed'] },
          },
        ],
      }),
      Parcel.countDocuments({ destinationBranch: b, status: 'in_transit' }),
      Parcel.countDocuments({ originBranch: b, status: 'booked' }),
      Parcel.countDocuments({
        destinationBranch: b,
        status: { $nin: ['delivered', 'cancelled'] },
      }),
      Parcel.countDocuments({ destinationBranch: b, status: 'delivered' }),
      Parcel.countDocuments({ destinationBranch: b, status: 'failed' }),
    ]);
  return { atBranchNow, incoming, bookedHere, destinedHere, delivered, failed };
};

/**
 * Operator status transition. Enforces the allowed flow, the operator's
 * branch, and COD collection. History is append-only.
 */
const transitionParcel = async (
  id: string,
  operator: AuthUser,
  target: ParcelStatus,
  opts: { note?: string; codCollected?: number } = {},
) => {
  const parcel = await Parcel.findById(id);
  if (!parcel) throw new AppError(404, 'Parcel not found');
  if (!operator.branch) throw new AppError(400, 'You are not assigned to a branch');
  if (TERMINAL.includes(parcel.status)) {
    throw new AppError(400, `A ${parcel.status} parcel can never change again`);
  }

  const atOrigin = String(parcel.originBranch) === operator.branch;
  const atDestination = String(parcel.destinationBranch) === operator.branch;
  const isSameBranch = sameBranch(parcel);

  // THE RULE TABLE. Read it like this: to move a parcel TO a status, it
  // must currently be IN one of the "from" statuses, and the operator must
  // belong to the "branch" side (origin or destination). Example: to mark
  // "in_transit", the parcel must be "received_at_origin" and the operator
  // must be from the origin branch. 'booked' and 'cancelled' have no
  // "from" — they are never a target of this function.
  const allowed: Record<
    ParcelStatus,
    { from: ParcelStatus[]; branch: 'origin' | 'destination' }
  > = {
    received_at_origin: { from: ['booked'], branch: 'origin' },
    in_transit: { from: ['received_at_origin'], branch: 'origin' },
    received_at_destination: { from: ['in_transit'], branch: 'destination' },
    out_for_delivery: {
      // Normal flow from received_at_destination, plus retry from failed.
      from: ['received_at_destination', 'failed'],
      branch: 'destination',
    },
    delivered: { from: ['out_for_delivery'], branch: 'destination' },
    failed: { from: ['out_for_delivery'], branch: 'destination' },
    booked: { from: [], branch: 'origin' },
    cancelled: { from: [], branch: 'origin' },
  };

  // Same-branch parcels skip transit: booked -> received_at_origin -> out_for_delivery.
  if (isSameBranch && target === 'out_for_delivery') {
    allowed.out_for_delivery = {
      from: ['received_at_origin', 'failed'],
      branch: 'origin',
    };
  }
  if (isSameBranch && target === 'in_transit') {
    throw new AppError(400, 'Same-branch parcels skip transit');
  }
  if (isSameBranch && target === 'received_at_destination') {
    throw new AppError(400, 'Same-branch parcels skip transit');
  }

  const rule = allowed[target];
  if (!rule.from.includes(parcel.status)) {
    throw new AppError(
      400,
      `Cannot move a ${parcel.status} parcel to ${target}`,
    );
  }
  const branchOk =
    rule.branch === 'origin' ? atOrigin : atDestination;
  if (!branchOk) {
    throw new AppError(
      403,
      `This action must be done by the ${rule.branch} branch operator`,
    );
  }

  if (target === 'failed' && !opts.note?.trim()) {
    throw new AppError(400, 'A failure reason is required');
  }

  // COD RULE: a cash-on-delivery parcel can only be delivered when the
  // rider has collected at least delivery charge + product price from the
  // receiver. If not enough cash was collected, the delivery is refused
  // and the parcel stays out for delivery.
  if (target === 'delivered' && parcel.paymentType === 'cod') {
    const due = codAmountDue(parcel.deliveryCharge, parcel.productAmount);
    const collected = opts.codCollected;
    if (collected === undefined || collected < due) {
      throw new AppError(
        400,
        `COD delivery needs at least ৳${due} collected (delivery ৳${parcel.deliveryCharge} + product ৳${parcel.productAmount})`,
      );
    }
    parcel.codCollected = collected;
    await Payment.findOneAndUpdate(
      { parcel: parcel._id, gateway: 'cash', status: 'pending' },
      { status: 'paid', paidAt: new Date() },
    );
  }

  parcel.status = target;
  parcel.statusHistory.push({
    status: target,
    branch: operator.branch as never,
    by: operator.id as never,
    note: opts.note ?? '',
    at: new Date(),
  });
  await parcel.save();
  const populated = await populateParcel(Parcel.findById(parcel._id)).exec();
  return populated;
};

const cancelParcel = async (
  id: string,
  user: AuthUser,
  note?: string,
) => {
  const parcel = await Parcel.findById(id);
  if (!parcel) throw new AppError(404, 'Parcel not found');
  if (TERMINAL.includes(parcel.status)) {
    throw new AppError(400, `A ${parcel.status} parcel can never change again`);
  }
  if (user.role === 'customer') {
    if (String(parcel.sender) !== user.id) {
      throw new AppError(403, 'This parcel does not belong to you');
    }
    // Customers may cancel only before the parcel is received at origin.
    if (parcel.status !== 'booked') {
      throw new AppError(
        400,
        'You can only cancel before the parcel is received at the origin branch — please contact support',
      );
    }
  } else if (user.role !== 'admin') {
    throw new AppError(403, 'Only customers and admins can cancel a parcel');
  }
  parcel.status = 'cancelled';
  parcel.statusHistory.push({
    status: 'cancelled',
    branch: null,
    by: user.id as never,
    note: note ?? 'Booking cancelled',
    at: new Date(),
  });
  await parcel.save();
  await Payment.updateMany(
    { parcel: parcel._id, status: 'pending' },
    { status: 'cancelled' },
  );
  const populated = await populateParcel(Parcel.findById(parcel._id)).exec();
  return populated;
};

/**
 * Public tracking — returns ONLY safe fields. Never phone, email, street
 * address, staff identity or payment details.
 */
const trackParcel = async (trackingId: string) => {
  const parcel = await Parcel.findOne({
    trackingId: trackingId.toUpperCase(),
  })
    .populate('originBranch', 'code name district area')
    .populate('destinationBranch', 'code name district area')
    .populate('statusHistory.branch', 'code name area');
  if (!parcel) throw new AppError(404, 'No parcel found for this tracking ID');

  const history = parcel.statusHistory.map((h) => ({
    status: h.status,
    at: h.at,
    branch: h.branch
      ? {
          code: (h.branch as unknown as { code: string }).code,
          name: (h.branch as unknown as { name: string }).name,
          area: (h.branch as unknown as { area: string }).area,
        }
      : null,
    note: h.note || undefined,
  }));
  const lastBranchEntry = [...parcel.statusHistory]
    .reverse()
    .find((h) => h.branch);
  const currentBranch = lastBranchEntry?.branch
    ? {
        code: (lastBranchEntry.branch as unknown as { code: string }).code,
        name: (lastBranchEntry.branch as unknown as { name: string }).name,
        area: (lastBranchEntry.branch as unknown as { area: string }).area,
      }
    : {
        code: (parcel.originBranch as unknown as { code: string }).code,
        name: (parcel.originBranch as unknown as { name: string }).name,
        area: (parcel.originBranch as unknown as { area: string }).area,
      };

  return {
    trackingId: parcel.trackingId,
    status: parcel.status,
    bookedAt: parcel.createdAt,
    estimatedDeliveryDate: parcel.estimatedDeliveryDate,
    origin: {
      code: (parcel.originBranch as unknown as { code: string }).code,
      name: (parcel.originBranch as unknown as { name: string }).name,
      district: (parcel.originBranch as unknown as { district: string }).district,
      area: (parcel.originBranch as unknown as { area: string }).area,
    },
    destination: {
      code: (parcel.destinationBranch as unknown as { code: string }).code,
      name: (parcel.destinationBranch as unknown as { name: string }).name,
      district: (parcel.destinationBranch as unknown as { district: string }).district,
      area: (parcel.destinationBranch as unknown as { area: string }).area,
    },
    currentBranch,
    history,
  };
};

export const parcelService = {
  calculateFee,
  createParcel,
  listParcels,
  getParcelById,
  operatorStats,
  transitionParcel,
  cancelParcel,
  trackParcel,
};
