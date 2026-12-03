/**
 * The Payment database model. tranId is unique — that is what
 * stops the same payment from being charged twice.
 */
import { Schema, model } from 'mongoose';
import type { IPayment } from './payment.interface.js';

const paymentSchema = new Schema<IPayment>(
  {
    parcel: { type: Schema.Types.ObjectId, ref: 'Parcel', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    gateway: { type: String, enum: ['sslcommerz', 'cash'], default: 'sslcommerz' },
    tranId: { type: String, required: true, unique: true, trim: true },
    amount: { type: Number, required: true, min: [0, 'Amount cannot be negative'] },
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'cancelled'],
      default: 'pending',
    },
    gatewayResponse: { type: Schema.Types.Mixed },
    paidAt: { type: Date },
  },
  { timestamps: true },
);

paymentSchema.index({ user: 1, createdAt: -1 });
paymentSchema.index({ parcel: 1 });

const Payment = model<IPayment>('Payment', paymentSchema);

export default Payment;
