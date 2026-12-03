'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Banknote,
  Package,
  Search,
  Truck,
  X,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, STATUS_LABELS, type Parcel } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  ConfirmDialog,
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  SkeletonRows,
  StatusBadge,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

function AdminParcelsInner() {
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [toCancel, setToCancel] = useState<Parcel | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (status) params.set('status', status);
      setParcels(await api.get<Parcel[]>(`/parcels?${params.toString()}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load parcels');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, status]);

  const cancel = async () => {
    if (!toCancel) return;
    setCancelling(true);
    setError('');
    try {
      await api.patch(`/parcels/${toCancel._id}/cancel`, {});
      setMessage('Parcel cancelled.');
      toast.success('Parcel cancelled.');
      setToCancel(null);
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Cancel failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="Parcel management"
          title="All parcels"
          sub="Search, inspect and manage every parcel in the network."
          actions={
            <Link href="/track" className="btn-outline btn-sm">
              Public tracking <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
      </FadeIn>

      {error && <ErrorBox message={error} />}
      {message && <p className="alert-success">{message}</p>}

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

      {loading ? (
        <SkeletonRows rows={6} />
      ) : parcels.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title="No parcels found"
          sub="Try a different tracking ID or status filter."
          action={
            (q || status) && (
              <button
                onClick={() => {
                  setQ('');
                  setStatus('');
                }}
                className="btn-outline"
              >
                Clear filters
              </button>
            )
          }
        />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              <span className="font-bold text-navy-950">{parcels.length}</span>{' '}
              parcel{parcels.length === 1 ? '' : 's'} shown
            </p>
            <span className="text-[11px] text-slate-400">
              Click a tracking ID to open the parcel
            </span>
          </div>

          {/* Desktop table */}
          <div className="table-shell hidden md:block">
            <div className="overflow-x-auto">
              <table className="data-table min-w-[960px]">
                <thead>
                  <tr>
                    <th>Tracking</th>
                    <th>Route</th>
                    <th>Sender</th>
                    <th>Receiver</th>
                    <th>Payment</th>
                    <th>Booked</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {parcels.map((p, i) => (
                    <motion.tr
                      key={p._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.03 }}
                    >
                      <td>
                        <Link
                          href={`/admin/parcels/${p._id}`}
                          className="font-mono text-xs font-bold text-navy-950 transition hover:text-brand-600"
                        >
                          {p.trackingId}
                        </Link>
                      </td>
                      <td>
                        <span className="flex items-center gap-1.5 text-xs text-slate-600">
                          {p.originBranch.code}
                          <Truck className="h-3 w-3 text-slate-400" />
                          {p.destinationBranch.code}
                        </span>
                      </td>
                      <td className="text-xs text-slate-600">{p.sender.name}</td>
                      <td className="text-xs text-slate-600">{p.receiverName}</td>
                      <td>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950">
                          <Banknote className="h-3.5 w-3.5 text-slate-400" />
                          {p.paymentType === 'cod' ? 'COD' : 'Prepaid'} ৳
                          {p.paymentType === 'cod'
                            ? p.deliveryCharge + p.productAmount
                            : p.deliveryCharge}
                        </span>
                      </td>
                      <td className="whitespace-nowrap text-xs text-slate-500">
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <StatusBadge status={p.status} />
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/admin/parcels/${p._id}`}
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand-600"
                            aria-label={`View ${p.trackingId}`}
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                          {p.status !== 'delivered' && p.status !== 'cancelled' && (
                            <button
                              onClick={() => setToCancel(p)}
                              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                              aria-label={`Cancel ${p.trackingId}`}
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {parcels.map((p, i) => (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.04 }}
                className="card !p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/admin/parcels/${p._id}`}
                    className="font-mono text-sm font-extrabold text-navy-950"
                  >
                    {p.trackingId}
                  </Link>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {p.originBranch.name} → {p.destinationBranch.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {p.sender.name} → {p.receiverName} · {p.weight} kg ·{' '}
                  {p.paymentType === 'cod' ? 'COD' : 'Prepaid'} ৳
                  {p.paymentType === 'cod'
                    ? p.deliveryCharge + p.productAmount
                    : p.deliveryCharge}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-[11px] text-slate-400">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </span>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/parcels/${p._id}`}
                      className="btn-outline btn-sm"
                    >
                      Open
                    </Link>
                    {p.status !== 'delivered' && p.status !== 'cancelled' && (
                      <button
                        onClick={() => setToCancel(p)}
                        className="btn-danger btn-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(toCancel)}
        title="Cancel this parcel?"
        description={
          toCancel
            ? `Parcel ${toCancel.trackingId} will be cancelled for both the customer and the branch network. This cannot be undone.`
            : ''
        }
        confirmLabel="Cancel parcel"
        busy={cancelling}
        onConfirm={() => void cancel()}
        onCancel={() => setToCancel(null)}
      />
    </div>
  );
}

export default function AdminParcelsPage() {
  return (
    <ProtectedRoute roles={['admin']}>
      <AdminParcelsInner />
    </ProtectedRoute>
  );
}
