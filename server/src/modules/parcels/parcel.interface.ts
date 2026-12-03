/**
 * TypeScript types for a parcel, its status values, and one entry
 * in its status history.
 */
import type { Document, Types } from 'mongoose';

export type ParcelStatus =
  | 'booked'
  | 'received_at_origin'
  | 'in_transit'
  | 'received_at_destination'
  | 'out_for_delivery'
  | 'delivered'
  | 'failed'
  | 'cancelled';

export type PaymentType = 'prepaid' | 'cod';

export interface IStatusHistoryEntry {
  status: ParcelStatus;
  /** Branch the parcel was at for this movement (null for booking/cancel). */
  branch?: Types.ObjectId | null;
  /** Staff user who recorded the movement (null for customer/system actions). */
  by?: Types.ObjectId | null;
  note?: string;
  at: Date;
}

export interface IParcel extends Document {
  trackingId: string;
  sender: Types.ObjectId;
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  originBranch: Types.ObjectId;
  destinationBranch: Types.ObjectId;
  weight: number;
  description: string;
  paymentType: PaymentType;
  /** Product price the receiver must pay on delivery (COD only). */
  productAmount: number;
  deliveryCharge: number;
  status: ParcelStatus;
  /** Append-only movement log. Entries are never edited or removed. */
  statusHistory: IStatusHistoryEntry[];
  /** Cash collected at delivery (COD). */
  codCollected: number;
  estimatedDeliveryDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
