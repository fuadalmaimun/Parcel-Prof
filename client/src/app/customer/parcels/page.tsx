'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  MapPin,
  Package,
  Plus,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { api, STATUS_LABELS, type Parcel } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  SkeletonRows,
  StatusBadge,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

function MyParcelsInner() {
  const { user } = useAuth();
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (q) params.set('q', q);
        if (status) params.set('status', status);
        const data = await api.get<Parcel[]>(`/parcels?${params.toString()}`);
        setParcels(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load parcels');
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [q, status]);

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="Shipments"
          title={
            user ? `Welcome back, ${user.name.split(' ')[0]}` : 'My parcels'
          }
          sub="Everything you have booked — search by tracking ID or filter by status."
          actions={
            <Link href="/customer/book" className="btn-primary">
              <Plus className="h-4 w-4" /> Book a parcel
            </Link>
          }
        />
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-card sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tracking ID…"
              className="input pl-10"
            />
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input sm:w-52"
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            {Object.entries(STATUS_LABELS).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
          {(q || status) && (
            <button
              type="button"
              onClick={() => {
                setQ('');
                setStatus('');
              }}
              className="btn-ghost btn-sm"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>
      </FadeIn>

      {error && <ErrorBox message={error} />}

      {loading ? (
        <SkeletonRows rows={4} />
      ) : parcels.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title={q || status ? 'No matching parcels' : 'No parcels yet'}
          sub={
            q || status
              ? 'Try a different tracking ID or status filter.'
              : 'Book your first parcel and it will show up here with live tracking.'
          }
          action={
            q || status ? (
              <button
                onClick={() => {
                  setQ('');
                  setStatus('');
                }}
                className="btn-outline"
              >
                Clear filters
              </button>
            ) : (
              <Link href="/customer/book" className="btn-primary">
                Book a parcel
              </Link>
            )
          }
        />
      ) : (
        <>
          <p className="text-xs font-medium text-slate-500">
            Showing <span className="font-bold text-navy-950">{parcels.length}</span>{' '}
            parcel{parcels.length === 1 ? '' : 's'}
            {status ? ` with status “${STATUS_LABELS[status as keyof typeof STATUS_LABELS]}”` : ''}
          </p>

          <div className="grid gap-4 lg:grid-cols-2">
            {parcels.map((p, i) => (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.05 }}
              >
                <Link
                  href={`/customer/parcels/${p._id}`}
                  className="group block h-full rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-base font-extrabold tracking-tight text-navy-950">
                        {p.trackingId}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Booked {new Date(p.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          From
                        </p>
                        <p className="truncate text-xs font-bold text-navy-950">
                          {p.originBranch.name}
                        </p>
                      </div>
                      <div className="flex flex-1 items-center gap-1 px-1">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                        <span className="h-px flex-1 border-t-2 border-dashed border-brand-200" />
                        <Truck className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                        <span className="h-px flex-1 border-t-2 border-dashed border-brand-200" />
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                      </div>
                      <div className="min-w-0 text-right">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          To
                        </p>
                        <p className="truncate text-xs font-bold text-navy-950">
                          {p.destinationBranch.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {p.receiverName}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Package className="h-3.5 w-3.5 text-slate-400" />
                      {p.weight} kg
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Banknote className="h-3.5 w-3.5 text-slate-400" />
                      {p.paymentType === 'cod' ? 'COD' : 'Prepaid'} ৳
                      {p.paymentType === 'cod'
                        ? p.deliveryCharge + p.productAmount
                        : p.deliveryCharge}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] font-semibold text-slate-400">
                      To: {p.receiverName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                      View parcel
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-4 py-3 text-xs text-slate-500">
        <span>Need to send another parcel?</span>
        <Link
          href="/customer/book"
          className="inline-flex items-center gap-1 font-bold text-brand-600 hover:text-brand-700"
        >
          Book a parcel <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default function MyParcelsPage() {
  return (
    <ProtectedRoute roles={['customer']}>
      <MyParcelsInner />
    </ProtectedRoute>
  );
}
