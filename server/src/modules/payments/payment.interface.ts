/**
 * TypeScript types for a payment: which parcel, which user, which
 * gateway, the amount, and the status.
 */
import type { Document, Types } from 'mongoose';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'cancelled';
export type PaymentGateway = 'sslcommerz' | 'cash';

export interface IPayment extends Document {
  parcel: Types.ObjectId;
  user: Types.ObjectId;
  gateway: PaymentGateway;
  tranId: string;
  amount: number;
  status: PaymentStatus;
  gatewayResponse?: Record<string, unknown>;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
