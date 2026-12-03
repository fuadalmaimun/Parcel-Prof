/**
 * TypeScript types for a user: name, email, phone, role, branch
 * (operators only), and status.
 */
import type { Document, Types } from 'mongoose';

export type UserRole = 'customer' | 'operator' | 'admin';
export type UserStatus = 'active' | 'suspended' | 'deactivated';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone: string;
  photo?: string;
  role: UserRole;
  /** Operators belong to exactly one branch. Null for customers/admins. */
  branch?: Types.ObjectId | null;
  status: UserStatus;
  googleId?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}
