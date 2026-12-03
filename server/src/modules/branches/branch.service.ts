/**
 * Branch business logic: list, create, update, activate /
 * deactivate, and safe delete — a branch that still has parcels
 * cannot be deleted.
 */
import AppError from '../../errors/AppError.js';
import Branch from './branch.model.js';
import Parcel from '../parcels/parcel.model.js';

const listBranches = async (query: { q?: string; includeInactive?: string }) => {
  const filter: Record<string, unknown> = {};
  if (query.includeInactive !== 'true') filter.active = true;
  if (query.q) {
    const re = new RegExp(query.q, 'i');
    filter.$or = [{ name: re }, { code: re }, { area: re }, { district: re }];
  }
  return Branch.find(filter).sort({ division: 1, district: 1, name: 1 });
};

const getBranch = async (id: string) => {
  const branch = await Branch.findById(id);
  if (!branch) throw new AppError(404, 'Branch not found');
  return branch;
};

const createBranch = async (data: {
  code: string;
  name: string;
  district: string;
  division: string;
  address: string;
  area: string;
}) => {
  const exists = await Branch.findOne({ code: data.code.toUpperCase() });
  if (exists) throw new AppError(409, 'A branch with this code already exists');
  return Branch.create({ ...data, code: data.code.toUpperCase() });
};

const updateBranch = async (
  id: string,
  data: Partial<{
    code: string;
    name: string;
    district: string;
    division: string;
    address: string;
    area: string;
    active: boolean;
  }>,
) => {
  if (data.code) data.code = data.code.toUpperCase();
  const branch = await Branch.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!branch) throw new AppError(404, 'Branch not found');
  return branch;
};

const deleteBranch = async (id: string) => {
  const inUse = await Parcel.exists({
    $or: [{ originBranch: id }, { destinationBranch: id }],
  });
  if (inUse) {
    throw new AppError(
      400,
      'Cannot delete a branch that has parcels — deactivate it instead',
    );
  }
  const branch = await Branch.findByIdAndDelete(id);
  if (!branch) throw new AppError(404, 'Branch not found');
  return branch;
};

export const branchService = {
  listBranches,
  getBranch,
  createBranch,
  updateBranch,
  deleteBranch,
};
