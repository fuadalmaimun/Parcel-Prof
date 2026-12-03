import { useEffect, useState } from 'react';
import { api, type Branch } from '../api/client.ts';
import { ErrorBox } from './ui.tsx';

interface FeeResult {
  from: { code: string; district: string };
  to: { code: string; district: string };
  weight: number;
  baseCharge: number;
  extraKg: number;
  deliveryCharge: number;
}

export default function FeeCalculator({
  onSelect,
}: {
  onSelect?: (fromId: string, toId: string, weight: number, charge: number) => void;
}) {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [weight, setWeight] = useState('1');
  const [result, setResult] = useState<FeeResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get<Branch[]>('/branches')
      .then(setBranches)
      .catch(() => setError('Could not load branches'));
  }, []);

  const calculate = async () => {
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const fee = await api.get<FeeResult>(
        `/parcels/fee?from=${from}&to=${to}&weight=${weight}`,
      );
      setResult(fee);
      onSelect?.(from, to, Number(weight), fee.deliveryCharge);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Calculation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="section-title">🧮 Delivery Fee Calculator</h2>
          <p className="page-sub">
            Dhaka → Dhaka up to 1 kg ৳60 · any other route up to 1 kg ৳120 · +৳20
            per extra kg (partial kg rounds up)
          </p>
        </div>
        <span className="badge bg-brand-100 text-brand-700">Instant quote</span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        <label className="block">
          <span className="label">From branch</span>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="input"
          >
            <option value="">Select…</option>
            {branches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} ({b.code})
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label">To branch</span>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="input"
          >
            <option value="">Select…</option>
            {branches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} ({b.code})
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label">Weight (kg)</span>
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="input"
          />
        </label>
        <div className="flex items-end">
          <button
            onClick={calculate}
            disabled={!from || !to || !weight || loading}
            className="btn-primary w-full"
          >
            {loading ? 'Calculating…' : 'Calculate'}
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-3">
          <ErrorBox message={error} />
        </div>
      )}

      {result && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
          <div className="text-sm text-emerald-900">
            <p className="font-semibold">
              {result.from.code} ({result.from.district}) → {result.to.code} (
              {result.to.district}) · {result.weight} kg
            </p>
            <p className="text-emerald-700">
              Base ৳{result.baseCharge} + {result.extraKg} extra kg × ৳20
            </p>
          </div>
          <p className="text-3xl font-extrabold tracking-tight text-emerald-700">
            ৳{result.deliveryCharge}
          </p>
        </div>
      )}
    </div>
  );
}
