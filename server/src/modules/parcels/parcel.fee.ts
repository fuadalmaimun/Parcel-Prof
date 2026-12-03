/**
 * Delivery charge rules (client brief):
 * - Dhaka -> Dhaka, up to 1 kg: ৳60
 * - Any other route, up to 1 kg: ৳120
 * - +৳20 per extra kg; partial kg rounds up
 *   (2.5 kg outside Dhaka = ৳120 + 2 x ৳20 = ৳160)
 */
export const calculateDeliveryCharge = (
  fromDistrict: string,
  toDistrict: string,
  weightKg: number,
): number => {
  const isDhakaToDhaka =
    fromDistrict.trim().toLowerCase() === 'dhaka' &&
    toDistrict.trim().toLowerCase() === 'dhaka';
  const base = isDhakaToDhaka ? 60 : 120;
  const extraKg = Math.max(0, Math.ceil(weightKg) - 1);
  return base + extraKg * 20;
};

/** Amount the receiver must pay at delivery for a COD parcel. */
export const codAmountDue = (
  deliveryCharge: number,
  productAmount: number,
): number => deliveryCharge + productAmount;
