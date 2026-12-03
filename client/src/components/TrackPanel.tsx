'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Copy,
  MapPin,
  PackageSearch,
  Radar,
  Search,
  Sparkles,
  Truck,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, STATUS_LABELS, type PublicTracking } from '@/lib/api';
import ParcelTimeline from '@/components/ParcelTimeline';
import {
  EmptyState,
  ErrorBox,
  SkeletonRows,
  StatusBadge,
} from '@/components/ui';

/** Public tracking search + result, shared by /track and /track/[id]. */
export default function TrackPanel({ initialId = '' }: { initialId?: string }) {
  const [input, setInput] = useState(initialId);
  const [result, setResult] = useState<PublicTracking | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const search = async (id: string) => {
    const clean = id.trim().toUpperCase();
    if (!clean) return;
    setInput(clean);
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await api.get<PublicTracking>(`/parcels/track/${clean}`);
      setResult(data);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Tracking failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) {
      setInput(initialId);
      void search(initialId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialId]);

  const copyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      toast.success('Tracking ID copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy the tracking ID.');
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div
        id="track-panel"
        className="scroll-mt-24 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-6"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void search(input);
          }}
          className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center"
        >
          <div className="flex shrink-0 items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F97316] text-white shadow-md shadow-orange-500/25">
              <Search className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0F172A] sm:text-lg">
                Track Your Parcel
              </h2>
              <p className="text-xs text-slate-500">
                Enter your tracking number to get real-time updates
              </p>
            </div>
          </div>

          <div className="flex max-w-2xl flex-1 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter tracking number (e.g. PP100001)..."
              aria-label="Tracking ID"
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm uppercase tracking-wide text-slate-800 transition-all placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F97316] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-[#EA580C]"
            >
              <Search className="h-4 w-4" />
              Track Now
            </button>
          </div>
        </form>

        {loading && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <SkeletonRows rows={3} />
          </div>
        )}
        {error && !loading && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <ErrorBox message={error} />
          </div>
        )}

        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 pt-4"
          >
            <div className="relative overflow-hidden bg-gradient-to-r from-navy-950 via-navy-900 to-brand-900 px-5 py-5 text-white sm:px-6">
              <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-50" />
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">
                    Tracking ID
                  </p>
                  <h2 className="mt-1 font-mono text-2xl font-extrabold tracking-tight">
                    {result.trackingId}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Booked {new Date(result.bookedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void copyId(result.trackingId)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <StatusBadge status={result.status} />
                </div>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      From
                    </p>
                    <p className="mt-1 truncate text-sm font-bold text-navy-950">
                      {result.origin.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {result.origin.area}, {result.origin.district}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-1 items-center px-1">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600 ring-4 ring-brand-100" />
                    <span className="h-px flex-1 border-t-2 border-dashed border-brand-200" />
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm">
                      <Truck className="h-4 w-4" />
                    </span>
                    <span className="h-px flex-1 border-t-2 border-dashed border-brand-200" />
                    <span className="h-2 w-2 shrink-0 rounded-full bg-accent-500 ring-4 ring-accent-100" />
                  </div>
                  <div className="min-w-0 text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      To
                    </p>
                    <p className="mt-1 truncate text-sm font-bold text-navy-950">
                      {result.destination.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {result.destination.area}, {result.destination.district}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-slate-100 bg-white p-3.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <MapPin className="h-3 w-3" /> Current location
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-navy-950">
                    {result.currentBranch.name}
                  </p>
                  <p className="text-xs text-slate-500">{result.currentBranch.code}</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-white p-3.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <Radar className="h-3 w-3" /> Status
                  </p>
                  <p className="mt-2">
                    <StatusBadge status={result.status} />
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-white p-3.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <CalendarDays className="h-3 w-3" /> Booked on
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-navy-950">
                    {new Date(result.bookedAt).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-slate-500">Booking date</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-white p-3.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <Clock className="h-3 w-3" /> Estimated delivery
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-navy-950">
                    {result.estimatedDeliveryDate
                      ? new Date(result.estimatedDeliveryDate).toLocaleDateString()
                      : '—'}
                  </p>
                  <p className="text-xs text-slate-500">Typical 24–72h</p>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="section-title">Movement timeline</h3>
                  <span className="text-xs text-slate-400">
                    {STATUS_LABELS[result.status]}
                  </span>
                </div>
                <ParcelTimeline
                  history={result.history}
                  currentStatus={result.status}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
                <span>
                  Need the details? Log in to your customer account to see full
                  parcel and payment information.
                </span>
                <Link href="/login" className="btn-outline btn-sm">
                  Customer login <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {!result && !loading && !error && !initialId && (
          <EmptyState
            icon={<PackageSearch className="h-7 w-7" />}
            title="Nothing tracked yet"
            sub="Try a demo tracking ID like PP100001 — or book a parcel to get your own."
            action={
              <button
                onClick={() => void search('PP100001')}
                className="btn-primary btn-sm"
              >
                Track demo parcel <ArrowRight className="h-3.5 w-3.5" />
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}
