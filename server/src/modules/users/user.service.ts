/**
 * User logic: list and search users, create operators and admins
 * (admin only), update a profile, and change status (suspend /
 * activate).
 */
import AppError from '../../errors/AppError.js';
import User from './user.model.js';
import Branch from '../branches/branch.model.js';
import type { UserRole, UserStatus } from './user.interface.js';

const sanitize = (user: { toObject: () => Record<string, unknown> }) => {
  const obj = user.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  return obj;
};

const listUsers = async (query: {
  role?: string;
  status?: string;
  q?: string;
}) => {
  const filter: Record<string, unknown> = {};
  if (query.role) filter.role = query.role;
  if (query.status) filter.status = query.status;
  if (query.q) {
    const re = new RegExp(query.q, 'i');
    filter.$or = [{ name: re }, { email: re }, { phone: re }];
  }
  const users = await User.find(filter)
    .select('-password')
    .populate('branch', 'code name district')
    .sort({ createdAt: -1 })
    .limit(200);
  return users;
};

const getUserById = async (id: string) => {
  const user = await User.findById(id)
    .select('-password')
    .populate('branch', 'code name district');
  if (!user) throw new AppError(404, 'User not found');
  return user;
};

/** Admin only: create an operator (or admin) account — never public. */
const createStaff = async (data: {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
  branch?: string;
}) => {
  if (!['operator', 'admin'].includes(data.role)) {
    throw new AppError(400, 'Staff accounts must be operator or admin');
  }
  if (data.role === 'operator' && !data.branch) {
    throw new AppError(400, 'Operators must belong to exactly one branch');
  }
  if (data.branch) {
    const branch = await Branch.findById(data.branch);
    if (!branch) throw new AppError(404, 'Branch not found');
  }
  const exists = await User.findOne({ email: data.email.toLowerCase() });
  if (exists) throw new AppError(409, 'An account with this email already exists');
  const user = await User.create({
    name: data.name,
    email: data.email.toLowerCase(),
    password: data.password,
    phone: data.phone,
    role: data.role,
    branch: data.branch ?? null,
  });
  return sanitize(user);
};

const updateOwnProfile = async (
  userId: string,
  data: { name?: string; phone?: string; photo?: string },
) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { ...(data.name && { name: data.name }), ...(data.phone && { phone: data.phone }), ...(data.photo !== undefined && { photo: data.photo }) },
    { new: true, runValidators: true },
  ).select('-password');
  if (!user) throw new AppError(404, 'User not found');
  return user;
};

const updateUserStatus = async (id: string, status: UserStatus) => {
  if (!['active', 'suspended', 'deactivated'].includes(status)) {
    throw new AppError(400, 'Invalid status');
  }
  const user = await User.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  ).select('-password');
  if (!user) throw new AppError(404, 'User not found');
  return user;
};

const assignBranch = async (id: string, branchId: string | null) => {
  const user = await User.findById(id);
  if (!user) throw new AppError(404, 'User not found');
  if (user.role !== 'operator') {
    throw new AppError(400, 'Only operators are assigned to a branch');
  }
  if (branchId) {
    const branch = await Branch.findById(branchId);
    if (!branch) throw new AppError(404, 'Branch not found');
  }
  user.branch = branchId as never;
  await user.save();
  return sanitize(user);
};

export const userService = {
  listUsers,
  getUserById,
  createStaff,
  updateOwnProfile,
  updateUserStatus,
  assignBranch,
  sanitize,
};
