/**
 * Demo data script (run with: npm run seed). It clears the database,
 * then creates 10 branches, 1 admin, 2 operators, 1 customer and
 * 7 sample parcels. Run it while the server is running.
 */
import mongoose from 'mongoose';
import connectDB, { disconnectDB, MEMORY_URI } from './config/db.js';
import { env } from './config/env.js';
import User from './modules/users/user.model.js';
import Branch from './modules/branches/branch.model.js';
import Parcel from './modules/parcels/parcel.model.js';
import Payment from './modules/payments/payment.model.js';
import { calculateDeliveryCharge } from './modules/parcels/parcel.fee.js';
import type { ParcelStatus } from './modules/parcels/parcel.interface.js';

const BRANCHES = [
  { code: 'DHK-HQ', name: 'Dhaka HQ', district: 'Dhaka', division: 'Dhaka', address: 'House 12, Road 5, Dhanmondi', area: 'Dhanmondi' },
  { code: 'CTG-01', name: 'Chattogram Branch', district: 'Chattogram', division: 'Chattogram', address: '12 Agrabad C/A', area: 'Agrabad' },
  { code: 'SYL-01', name: 'Sylhet Branch', district: 'Sylhet', division: 'Sylhet', address: '45 Zindabazar', area: 'Zindabazar' },
  { code: 'RAJ-01', name: 'Rajshahi Branch', district: 'Rajshahi', division: 'Rajshahi', address: '8 Shaheb Bazar', area: 'Shaheb Bazar' },
  { code: 'KHU-01', name: 'Khulna Branch', district: 'Khulna', division: 'Khulna', address: '21 KDA Avenue', area: 'Sonadanga' },
  { code: 'BAR-01', name: 'Barishal Branch', district: 'Barishal', division: 'Barishal', address: '3 Sadar Road', area: 'Sadar' },
  { code: 'RNG-01', name: 'Rangpur Branch', district: 'Rangpur', division: 'Rangpur', address: '17 Station Road', area: 'Jahaj Company' },
  { code: 'MYM-01', name: 'Mymensingh Branch', district: 'Mymensingh', division: 'Mymensingh', address: '9 Ganginarpar', area: 'Ganginarpar' },
  { code: 'CUM-01', name: 'Cumilla Branch', district: 'Cumilla', division: 'Chattogram', address: '6 Kandirpar', area: 'Kandirpar' },
  { code: 'NAR-01', name: 'Narayanganj Branch', district: 'Narayanganj', division: 'Dhaka', address: '14 BB Road', area: 'Chashara' },
];

const seed = async (): Promise<void> => {
  // Seed into the SAME database the API uses. If the API server is already
  // running, its in-memory MongoDB is on the fixed local URI — connect to
  // it directly. Otherwise start a memory server of our own (same fixed
  // port + data folder, so the data is still there when the API starts).
  const uri = env.DATABASE_URL || MEMORY_URI;
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log(`Connected to MongoDB at ${uri}`);
  } catch {
    console.log('No MongoDB running yet — starting a local one for seeding...');
    await connectDB();
  }
  console.log('Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Branch.deleteMany({}),
    Parcel.deleteMany({}),
    Payment.deleteMany({}),
  ]);

  const branches = await Branch.insertMany(BRANCHES);
  const byCode = (code: string) => branches.find((b) => b.code === code)!;
  console.log(`Created ${branches.length} branches`);

  const admin = await User.create({
    name: 'ParcelPro Admin',
    email: 'admin@parcelpro.test',
    password: 'Admin123!',
    phone: '01700000001',
    role: 'admin',
  });
  const dhakaOperator = await User.create({
    name: 'Dhaka Operator',
    email: 'op.dhaka@parcelpro.test',
    password: 'Operator123!',
    phone: '01700000002',
    role: 'operator',
    branch: byCode('DHK-HQ')._id,
  });
  const ctgOperator = await User.create({
    name: 'Chattogram Operator',
    email: 'op.ctg@parcelpro.test',
    password: 'Operator123!',
    phone: '01700000003',
    role: 'operator',
    branch: byCode('CTG-01')._id,
  });
  const customer = await User.create({
    name: 'Demo Customer',
    email: 'customer@parcelpro.test',
    password: 'Customer123!',
    phone: '01700000004',
    role: 'customer',
  });
  console.log('Created admin, 2 operators, 1 customer');

  const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);
  const history = (
    steps: { status: ParcelStatus; branchCode: string; by: unknown; note: string; days: number }[],
  ) =>
    steps.map((s) => ({
      status: s.status,
      branch: byCode(s.branchCode)._id,
      by: s.by as never,
      note: s.note,
      at: daysAgo(s.days),
    }));

  const makeParcel = async (opts: {
    trackingId: string;
    receiverName: string;
    receiverPhone: string;
    receiverAddress: string;
    from: string;
    to: string;
    weight: number;
    description: string;
    paymentType: 'prepaid' | 'cod';
    productAmount?: number;
    status: ParcelStatus;
    steps: { status: ParcelStatus; branchCode: string; by: unknown; note: string; days: number }[];
    codCollected?: number;
    paymentStatus: 'pending' | 'paid';
  }) => {
    const origin = byCode(opts.from);
    const destination = byCode(opts.to);
    const charge = calculateDeliveryCharge(origin.district, destination.district, opts.weight);
    const parcel = await Parcel.create({
      trackingId: opts.trackingId,
      sender: customer._id,
      receiverName: opts.receiverName,
      receiverPhone: opts.receiverPhone,
      receiverAddress: opts.receiverAddress,
      originBranch: origin._id,
      destinationBranch: destination._id,
      weight: opts.weight,
      description: opts.description,
      paymentType: opts.paymentType,
      productAmount: opts.paymentType === 'cod' ? opts.productAmount ?? 0 : 0,
      deliveryCharge: charge,
      status: opts.status,
      statusHistory: history(opts.steps),
      codCollected: opts.codCollected ?? 0,
      estimatedDeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      createdAt: daysAgo(opts.steps[0]?.days ?? 1),
    });
    const amount =
      opts.paymentType === 'cod'
        ? charge + (opts.productAmount ?? 0)
        : charge;
    await Payment.create({
      parcel: parcel._id,
      user: customer._id,
      gateway: opts.paymentType === 'cod' ? 'cash' : 'sslcommerz',
      tranId:
        opts.paymentType === 'cod'
          ? `CASH-${opts.trackingId}`
          : `SEED-${opts.trackingId}`,
      amount,
      status: opts.paymentStatus,
      paidAt: opts.paymentStatus === 'paid' ? daysAgo(1) : undefined,
    });
    return parcel;
  };

  await makeParcel({
    trackingId: 'PP100001',
    receiverName: 'Tanvir Hasan',
    receiverPhone: '01811111111',
    receiverAddress: 'Flat 3B, Agrabad, Chattogram',
    from: 'DHK-HQ',
    to: 'CTG-01',
    weight: 1.5,
    description: 'Books — 3 pcs',
    paymentType: 'prepaid',
    status: 'booked',
    steps: [{ status: 'booked', branchCode: 'DHK-HQ', by: customer._id, note: 'Parcel booked', days: 0 }],
    paymentStatus: 'pending',
  });
  await makeParcel({
    trackingId: 'PP100002',
    receiverName: 'Nusrat Jahan',
    receiverPhone: '01822222222',
    receiverAddress: 'House 9, Zindabazar, Sylhet',
    from: 'DHK-HQ',
    to: 'SYL-01',
    weight: 0.8,
    description: 'Clothing parcel',
    paymentType: 'prepaid',
    status: 'received_at_origin',
    steps: [
      { status: 'booked', branchCode: 'DHK-HQ', by: customer._id, note: 'Parcel booked', days: 2 },
      { status: 'received_at_origin', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Received at Dhaka HQ', days: 1 },
    ],
    paymentStatus: 'paid',
  });
  await makeParcel({
    trackingId: 'PP100003',
    receiverName: 'Rahim Uddin',
    receiverPhone: '01833333333',
    receiverAddress: '12 Jamal Khan Road, Chattogram',
    from: 'DHK-HQ',
    to: 'CTG-01',
    weight: 2.5,
    description: 'Electronics — headphones',
    paymentType: 'prepaid',
    status: 'in_transit',
    steps: [
      { status: 'booked', branchCode: 'DHK-HQ', by: customer._id, note: 'Parcel booked', days: 3 },
      { status: 'received_at_origin', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Received at Dhaka HQ', days: 2 },
      { status: 'in_transit', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Dispatched to Chattogram', days: 1 },
    ],
    paymentStatus: 'paid',
  });
  await makeParcel({
    trackingId: 'PP100004',
    receiverName: 'Mitu Akter',
    receiverPhone: '01844444444',
    receiverAddress: 'Road 8, Dhanmondi, Dhaka',
    from: 'CTG-01',
    to: 'DHK-HQ',
    weight: 1,
    description: 'Handicraft — paid on delivery',
    paymentType: 'cod',
    productAmount: 1200,
    status: 'received_at_destination',
    steps: [
      { status: 'booked', branchCode: 'CTG-01', by: customer._id, note: 'Parcel booked', days: 4 },
      { status: 'received_at_origin', branchCode: 'CTG-01', by: ctgOperator._id, note: 'Received at Chattogram', days: 3 },
      { status: 'in_transit', branchCode: 'CTG-01', by: ctgOperator._id, note: 'Dispatched to Dhaka', days: 2 },
      { status: 'received_at_destination', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Received at Dhaka HQ', days: 1 },
    ],
    paymentStatus: 'pending',
  });
  await makeParcel({
    trackingId: 'PP100005',
    receiverName: 'Sakib Ahmed',
    receiverPhone: '01855555555',
    receiverAddress: 'Chashara, Narayanganj',
    from: 'DHK-HQ',
    to: 'NAR-01',
    weight: 3,
    description: 'Shoes — COD',
    paymentType: 'cod',
    productAmount: 850,
    status: 'out_for_delivery',
    steps: [
      { status: 'booked', branchCode: 'DHK-HQ', by: customer._id, note: 'Parcel booked', days: 3 },
      { status: 'received_at_origin', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Received at Dhaka HQ', days: 2 },
      { status: 'in_transit', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Dispatched to Narayanganj', days: 1 },
      { status: 'received_at_destination', branchCode: 'NAR-01', by: dhakaOperator._id, note: 'Received at Narayanganj', days: 0 },
      { status: 'out_for_delivery', branchCode: 'NAR-01', by: dhakaOperator._id, note: 'Out for delivery', days: 0 },
    ],
    paymentStatus: 'pending',
  });
  await makeParcel({
    trackingId: 'PP100006',
    receiverName: 'Farhana Islam',
    receiverPhone: '01866666666',
    receiverAddress: 'House 5, Dhanmondi, Dhaka',
    from: 'DHK-HQ',
    to: 'DHK-HQ',
    weight: 0.5,
    description: 'Documents',
    paymentType: 'prepaid',
    status: 'delivered',
    steps: [
      { status: 'booked', branchCode: 'DHK-HQ', by: customer._id, note: 'Parcel booked', days: 2 },
      { status: 'received_at_origin', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Received at Dhaka HQ', days: 1 },
      { status: 'out_for_delivery', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Out for delivery', days: 0 },
      { status: 'delivered', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Delivered to receiver', days: 0 },
    ],
    paymentStatus: 'paid',
  });
  await makeParcel({
    trackingId: 'PP100007',
    receiverName: 'Arif Hossain',
    receiverPhone: '01877777777',
    receiverAddress: 'Shaheb Bazar, Rajshahi',
    from: 'DHK-HQ',
    to: 'RAJ-01',
    weight: 2,
    description: 'Home appliance parts',
    paymentType: 'prepaid',
    status: 'failed',
    steps: [
      { status: 'booked', branchCode: 'DHK-HQ', by: customer._id, note: 'Parcel booked', days: 3 },
      { status: 'received_at_origin', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Received at Dhaka HQ', days: 2 },
      { status: 'in_transit', branchCode: 'DHK-HQ', by: dhakaOperator._id, note: 'Dispatched to Rajshahi', days: 1 },
      { status: 'received_at_destination', branchCode: 'RAJ-01', by: dhakaOperator._id, note: 'Received at Rajshahi', days: 0 },
      { status: 'out_for_delivery', branchCode: 'RAJ-01', by: dhakaOperator._id, note: 'Out for delivery', days: 0 },
      { status: 'failed', branchCode: 'RAJ-01', by: dhakaOperator._id, note: 'Receiver unavailable', days: 0 },
    ],
    paymentStatus: 'paid',
  });

  console.log('Created 7 sample parcels (booked, received_at_origin, in_transit, received_at_destination, out_for_delivery, delivered, failed)');
  console.log('Seed complete.');
  console.log('  admin:    admin@parcelpro.test / Admin123!');
  console.log('  operator: op.dhaka@parcelpro.test / Operator123! (Dhaka HQ)');
  console.log('  operator: op.ctg@parcelpro.test / Operator123! (Chattogram)');
  console.log('  customer: customer@parcelpro.test / Customer123!');
  await disconnectDB();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
