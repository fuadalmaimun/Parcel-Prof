/**
 * The Branch database model (Mongoose schema). This is what creates
 * the "branches" collection in MongoDB.
 */
import { Schema, model } from 'mongoose';
import type { IBranch } from './branch.interface.js';

const branchSchema = new Schema<IBranch>(
  {
    code: {
      type: String,
      required: [true, 'Branch code is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: { type: String, required: [true, 'Branch name is required'], trim: true },
    district: { type: String, required: [true, 'District is required'], trim: true },
    division: { type: String, required: [true, 'Division is required'], trim: true },
    address: { type: String, required: [true, 'Address is required'], trim: true },
    area: { type: String, required: [true, 'Area is required'], trim: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

branchSchema.index({ district: 1 });
branchSchema.index({ name: 'text', code: 'text', area: 'text', district: 'text' });

const Branch = model<IBranch>('Branch', branchSchema);

export default Branch;
