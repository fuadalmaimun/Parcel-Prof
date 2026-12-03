/**
 * Counts things for the admin dashboard: users, branches, parcels
 * and payments, grouped by status, plus total COD cash collected.
 */
import User from '../users/user.model.js';
import Branch from '../branches/branch.model.js';
import Parcel from '../parcels/parcel.model.js';
import Payment from '../payments/payment.model.js';

const getStats = async () => {
  const [totalUsers, totalBranches, activeBranches, totalParcels, totalPayments] =
    await Promise.all([
      User.countDocuments(),
      Branch.countDocuments(),
      Branch.countDocuments({ active: true }),
      Parcel.countDocuments(),
      Payment.countDocuments(),
    ]);

  const usersByRole = await User.aggregate([
    { $group: { _id: '$role', count: { $sum: 1 } } },
  ]);
  const usersByStatus = await User.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const parcelsByStatus = await Parcel.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const paymentsByStatus = await Payment.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const paidAgg = await Payment.aggregate([
    { $match: { status: 'paid' } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);
  const codAgg = await Parcel.aggregate([
    { $group: { _id: null, total: { $sum: '$codCollected' } } },
  ]);

  const toMap = (rows: { _id: string; count: number }[]) =>
    Object.fromEntries(rows.map((r) => [r._id, r.count]));

  return {
    users: {
      total: totalUsers,
      byRole: toMap(usersByRole),
      byStatus: toMap(usersByStatus),
    },
    branches: { total: totalBranches, active: activeBranches },
    parcels: { total: totalParcels, byStatus: toMap(parcelsByStatus) },
    payments: {
      total: totalPayments,
      byStatus: toMap(paymentsByStatus),
      paidAmount: paidAgg[0]?.total ?? 0,
    },
    codCollectedTotal: codAgg[0]?.total ?? 0,
  };
};

export const adminService = { getStats };
