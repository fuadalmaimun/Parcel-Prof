/**
 * TypeScript types for a branch: what fields it has and what type
 * each field is. No database code here — just the shape.
 */
import type { Document } from 'mongoose';

export interface IBranch extends Document {
  code: string;
  name: string;
  district: string;
  division: string;
  address: string;
  area: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
