'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, type Branch } from '@/lib/api';
import { ErrorBox } from '@/components/ui';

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
    if (!from || !to || !weight) return;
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
      const msg = e instanceof Error ? e.message : 'Calculation failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const selectCls =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#F97316]';

  return (
    <section id="calculator" className="scroll-mt-24 bg-[#F8FAFC] pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg lg:grid-cols-12">
          {/* Left Dark Navy Banner */}
          <div className="relative flex items-center gap-4 bg-gradient-to-br from-[#0B172A] to-[#162C50] p-7 text-white lg:col-span-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F97316] shadow-lg shadow-orange-500/30">
              <Calculator className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold leading-snug">
                Delivery Fee Calculator
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Calculate your delivery fee in just a few clicks.
              </p>
            </div>
            <svg aria-hidden viewBox="0 0 60 30" className="absolute -bottom-1 right-3 h-8 w-14 text-[#F97316]">
              <path d="M2 26 C 18 8, 36 8, 52 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M45 4 L54 10 L45 17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Right Form Controls */}
          <div className="flex flex-col justify-center p-6 sm:p-7 lg:col-span-8">
            <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  From
                </label>
                <select
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    setResult(null);
                  }}
                  className={selectCls}
                >
                  <option value="">Select District</option>
                  {branches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  To
                </label>
                <select
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    setResult(null);
                  }}
                  className={selectCls}
                >
                  <option value="">Select District</option>
                  {branches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Package Weight
                </label>
                <select
                  value={weight}
                  onChange={(e) => {
                    setWeight(e.target.value);
                    setResult(null);
                  }}
                  aria-label="Package weight"
                  className={selectCls}
                >
                  <option value="">Select Weight</option>
                  <option value="0.5">0.5 kg</option>
                  <option value="1">1 kg</option>
                  <option value="1.5">1.5 kg</option>
                  <option value="2">2 kg</option>
                  <option value="2.5">2.5 kg</option>
                  <option value="3">3 kg</option>
                  <option value="5">5 kg</option>
                  <option value="7">7 kg</option>
                  <option value="10">10 kg</option>
                </select>
              </div>

              <button
                type="button"
                onClick={calculate}
                disabled={!from || !to || !weight || loading}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Calculating
                  </>
                ) : (
                  'Calculate'
                )}
              </button>
            </div>

            <p className="mt-3 text-[11px] text-slate-500">
              Dhaka → Dhaka ৳60 · any other route ৳120 · +৳20 per extra kg
              (partial kg rounds up).
            </p>

            {error && (
              <div className="mt-3">
                <ErrorBox message={error} />
              </div>
            )}

            {result && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-sm">
                <span className="text-slate-600">
                  Delivery charge ({result.from.code} → {result.to.code},{' '}
                  {result.weight} kg):{' '}
                  <span className="text-xs text-slate-400">
                    ৳{result.baseCharge} base + ৳{result.extraKg * 20} extra
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 text-lg font-extrabold text-[#F97316]">
                  <CheckCircle2 className="h-4 w-4" /> ৳{result.deliveryCharge} BDT
                </span>
                <Link
                  href="/customer/book"
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700"
                >
                  Book now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
