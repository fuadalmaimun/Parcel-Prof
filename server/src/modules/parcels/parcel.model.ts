/**
 * The Parcel database model. A parcel also stores its full
 * statusHistory — every move, who did it, at which branch, and
 * when. That history can never be edited afterwards.
 */
import { Schema, model } from 'mongoose';
import type { IParcel } from './parcel.interface.js';

const statusHistorySchema = new Schema(
  {
    status: {
      type: String,
      enum: [
        'booked',
        'received_at_origin',
        'in_transit',
        'received_at_destination',
        'out_for_delivery',
        'delivered',
        'failed',
        'cancelled',
      ],
      required: true,
    },
    branch: { type: Schema.Types.ObjectId, ref: 'Branch', default: null },
    by: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    note: { type: String, default: '' },
    at: { type: Date, default: Date.now },
  },
  { _id: false },
);

const parcelSchema = new Schema<IParcel>(
  {
    trackingId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    receiverName: { type: String, required: [true, 'Receiver name is required'], trim: true },
    receiverPhone: { type: String, required: [true, 'Receiver phone is required'], trim: true },
    receiverAddress: { type: String, required: [true, 'Receiver address is required'], trim: true },
    originBranch: { type: Schema.Types.ObjectId, ref: 'Branch', required: true },
    destinationBranch: { type: Schema.Types.ObjectId, ref: 'Branch', required: true },
    weight: { type: Number, required: [true, 'Weight is required'], min: [0.1, 'Weight must be positive'] },
    description: { type: String, default: '', trim: true },
    paymentType: { type: String, enum: ['prepaid', 'cod'], required: true },
    productAmount: { type: Number, default: 0, min: [0, 'Product amount cannot be negative'] },
    deliveryCharge: { type: Number, required: true, min: [0, 'Delivery charge cannot be negative'] },
    status: {
      type: String,
      enum: [
        'booked',
        'received_at_origin',
        'in_transit',
        'received_at_destination',
        'out_for_delivery',
        'delivered',
        'failed',
        'cancelled',
      ],
      default: 'booked',
    },
    statusHistory: { type: [statusHistorySchema], default: [] },
    codCollected: { type: Number, default: 0, min: [0, 'Collected cash cannot be negative'] },
    estimatedDeliveryDate: { type: Date },
  },
  { timestamps: true },
);

parcelSchema.index({ sender: 1, createdAt: -1 });
parcelSchema.index({ originBranch: 1 });
parcelSchema.index({ destinationBranch: 1 });
parcelSchema.index({ status: 1 });

const Parcel = model<IParcel>('Parcel', parcelSchema);

export default Parcel;
