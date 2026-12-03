'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowRightLeft,
  Calculator,
  Loader2,
  MapPin,
  Route,
  Scale,
  Truck,
  Zap,
} from 'lucide-react';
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

  const swap = () => {
    setFrom(to);
    setTo(from);
    setResult(null);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/25">
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-bold text-navy-950">Delivery fee calculator</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Choose a route and weight for an instant, accurate quote.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-1 text-[11px] font-bold text-accent-700 ring-1 ring-inset ring-accent-100">
          <Zap className="h-3 w-3" /> Instant quote
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
            <label className="block">
              <span className="label flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-bold text-white">
                  A
                </span>
                From branch
              </span>
              <select
                value={from}
                onChange={(e) => {
                  setFrom(e.target.value);
                  setResult(null);
                }}
                className="input"
              >
                <option value="">Select origin…</option>
                {branches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={swap}
              aria-label="Swap origin and destination"
              className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-soft transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 sm:mb-0.5"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </button>

            <label className="block">
              <span className="label flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent-500 text-[9px] font-bold text-white">
                  B
                </span>
                To branch
              </span>
              <select
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  setResult(null);
                }}
                className="input"
              >
                <option value="">Select destination…</option>
                {branches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <label className="block">
              <span className="label flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-slate-400" /> Weight
              </span>
              <div className="relative">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weight}
                  onChange={(e) => {
                    setWeight(e.target.value);
                    setResult(null);
                  }}
                  className="input pr-12"
                  aria-label="Parcel weight in kilograms"
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                  kg
                </span>
              </div>
            </label>
            <button
              onClick={calculate}
              disabled={!from || !to || !weight || loading}
              className="btn-primary w-full sm:w-auto sm:px-6"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Calculating
                </>
              ) : (
                <>
                  Calculate <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 ring-1 ring-inset ring-slate-100">
              Dhaka → Dhaka ৳60
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 ring-1 ring-inset ring-slate-100">
              Other routes ৳120
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 ring-1 ring-inset ring-slate-100">
              +৳20 / extra kg
            </span>
          </div>

          {error && (
            <div className="mt-3">
              <ErrorBox message={error} />
            </div>
          )}
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-5 text-white sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/25 blur-2xl" />

          {result ? (
            <motion.div
              key={`${result.from.code}-${result.to.code}-${result.weight}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">
                  Your quote
                </span>
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                  Ready
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold">
                <span className="flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 ring-1 ring-inset ring-white/10">
                  <MapPin className="h-3.5 w-3.5 text-brand-300" />
                  {result.from.code}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 ring-1 ring-inset ring-white/10">
                  <MapPin className="h-3.5 w-3.5 text-accent-300" />
                  {result.to.code}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {result.from.district} → {result.to.district} · {result.weight} kg
              </p>

              <p className="mt-4 text-4xl font-extrabold tracking-tight">
                ৳{result.deliveryCharge}
              </p>
              <p className="text-[11px] text-slate-400">Total delivery charge</p>

              <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Base charge (up to 1 kg)</dt>
                  <dd className="font-semibold">৳{result.baseCharge}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">
                    Extra weight ({result.extraKg} kg × ৳20)
                  </dt>
                  <dd className="font-semibold">৳{result.extraKg * 20}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2 text-sm">
                  <dt className="font-semibold text-white">Delivery charge</dt>
                  <dd className="font-extrabold text-brand-200">
                    ৳{result.deliveryCharge}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-[10px] leading-relaxed text-slate-500">
                This is the exact charge applied when you book this route.
              </p>
            </motion.div>
          ) : (
            <div className="relative flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur">
                <Route className="h-6 w-6 text-brand-200" />
              </span>
              <p className="mt-4 text-sm font-bold">Your instant quote</p>
              <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-slate-400">
                Select an origin, destination and weight — the exact delivery
                charge will appear here.
              </p>
              <div className="mt-5 flex items-center gap-2 text-[10px] font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 ring-1 ring-inset ring-white/10">
                  <Truck className="h-3 w-3" /> 8 divisions
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 ring-1 ring-inset ring-white/10">
                  <Zap className="h-3 w-3" /> Same logic
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
