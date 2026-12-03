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
  FadeIn,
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
    <div className="mx-auto max-w-4xl space-y-6">
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">
              <Radar className="h-3.5 w-3.5" /> Track &amp; trace
            </p>
            <h1 className="page-title mt-2">Track your parcel</h1>
            <p className="page-sub">
              Enter the tracking ID from your booking — no login needed.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live tracking
          </span>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-5 text-white shadow-xl sm:p-7">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/25 blur-2xl" />
          <div className="relative">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <PackageSearch className="h-4 w-4 text-brand-300" />
              Where is your parcel?
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Public tracking shows route, status and movement history — never
              personal details.
            </p>

            <form
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                void search(input);
              }}
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Tracking ID, e.g. PP100001"
                  aria-label="Tracking ID"
                  className="w-full rounded-xl border-0 bg-white py-3.5 pl-11 pr-4 font-mono text-base font-semibold uppercase tracking-wide text-navy-950 shadow-sm placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-400 sm:text-sm"
                />
              </div>
              <button className="btn-accent shrink-0 rounded-xl px-6 py-3.5 shadow-lg">
                <Search className="h-4 w-4" /> Track parcel
              </button>
            </form>

            <button
              type="button"
              onClick={() => void search('PP100001')}
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-200 transition hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5" /> Try the demo parcel PP100001
            </button>
          </div>
        </section>
      </FadeIn>

      {loading && <SkeletonRows rows={4} />}
      {error && !loading && <ErrorBox message={error} />}

      {result && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card"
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
            {/* Route visualization */}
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

      {!result && !loading && !error && (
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
  );
}
