import FeeCalculator from '../../components/FeeCalculator.tsx';

export default function FeePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="page-title">Delivery fee</h1>
      <FeeCalculator />
      <div className="card text-sm">
        <h2 className="font-bold">How the fee works</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
          <li>Dhaka → Dhaka, up to 1 kg: ৳60</li>
          <li>Any other route, up to 1 kg: ৳120</li>
          <li>+৳20 for every extra kg (partial kg rounds up — 2.5 kg counts as 3 kg)</li>
          <li>Example: 2.5 kg outside Dhaka = ৳120 + 2 × ৳20 = ৳160</li>
          <li>Cash on delivery adds the product price, paid by the receiver at the door.</li>
        </ul>
      </div>
    </div>
  );
}
