'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Banknote,
  Package,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { api, type Parcel } from '@/lib/api';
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

const VIEWS = [
  {
    key: 'at-branch-now',
    label: 'At my branch now',
    description: 'Parcels physically waiting at your branch right now.',
  },
  {
    key: 'incoming',
    label: 'Incoming',
    description: 'Parcels travelling towards your branch.',
  },
  {
    key: 'booked-here',
    label: 'Booked here',
    description: 'Parcels whose journey started at your branch.',
  },
  {
    key: 'destined-here',
    label: 'Destined here',
    description: 'Parcels addressed for delivery in your area.',
  },
] as const;

function OperatorParcelsInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const view = searchParams.get('view') || 'at-branch-now';
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get<Parcel[]>(`/parcels?view=${view}`)
      .then(setParcels)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load parcels'))
      .finally(() => setLoading(false));
  }, [view]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return parcels;
    return parcels.filter((p) =>
      `${p.trackingId} ${p.receiverName} ${p.receiverPhone} ${p.originBranch.name} ${p.destinationBranch.name}`
        .toLowerCase()
        .includes(term),
    );
  }, [parcels, q]);

  const activeView = VIEWS.find((v) => v.key === view) ?? VIEWS[0];

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="Branch desk"
          title="Branch parcels"
          sub={activeView.description}
          actions={
            <Link href="/track" className="btn-outline btn-sm">
              Public tracking <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-soft">
          {VIEWS.map((v) => (
            <button
              key={v.key}
              onClick={() => router.push(`/operator/parcels?view=${v.key}`)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                view === v.key
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-navy-950'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </FadeIn>

      {error && <ErrorBox message={error} />}

      <FadeIn delay={0.08}>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-card sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filter by tracking ID, receiver or branch…"
              className="input pl-10"
            />
          </div>
          {q && (
            <button onClick={() => setQ('')} className="btn-ghost btn-sm">
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          )}
          {!loading && (
            <span className="text-xs text-slate-500">
              <span className="font-bold text-navy-950">{filtered.length}</span>{' '}
              parcel{filtered.length === 1 ? '' : 's'}
            </span>
          )}
        </div>
      </FadeIn>

      {loading ? (
        <SkeletonRows rows={5} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title={q ? 'No matching parcels' : 'No parcels in this view'}
          sub={
            q
              ? 'Try a different tracking ID, receiver or branch name.'
              : 'Parcels matching this view will appear here.'
          }
          action={
            q && (
              <button onClick={() => setQ('')} className="btn-outline">
                Clear filter
              </button>
            )
          }
        />
      ) : (
        <>
          <div className="table-shell hidden md:block">
            <div className="overflow-x-auto">
              <table className="data-table min-w-[820px]">
                <thead>
                  <tr>
                    <th>Tracking</th>
                    <th>Route</th>
                    <th>Receiver</th>
                    <th>Weight</th>
                    <th>Payment</th>
                    <th>Booked</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => (
                    <motion.tr
                      key={p._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.03 }}
                    >
                      <td>
                        <Link
                          href={`/operator/parcels/${p._id}`}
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
                      <td className="text-xs text-slate-600">{p.receiverName}</td>
                      <td className="text-xs text-slate-600">{p.weight} kg</td>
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
                        <Link
                          href={`/operator/parcels/${p._id}`}
                          className="inline-flex rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand-600"
                          aria-label={`Open ${p.trackingId}`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3 md:hidden">
            {filtered.map((p, i) => (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.04 }}
              >
                <Link
                  href={`/operator/parcels/${p._id}`}
                  className="card block !p-4 transition hover:border-brand-200 hover:shadow-card-hover"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-sm font-extrabold text-navy-950">
                        {p.trackingId}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {p.originBranch.name} → {p.destinationBranch.name}
                      </p>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>To: {p.receiverName}</span>
                    <span>{p.weight} kg</span>
                    <span>
                      {p.paymentType === 'cod' ? 'COD' : 'Prepaid'} ৳
                      {p.paymentType === 'cod'
                        ? p.deliveryCharge + p.productAmount
                        : p.deliveryCharge}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] text-slate-400">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                      Open parcel <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function OperatorParcelsPage() {
  return (
    <ProtectedRoute roles={['operator']}>
      <Suspense
        fallback={
          <div className="space-y-3">
            <SkeletonRows rows={3} />
          </div>
        }
      >
        <OperatorParcelsInner />
      </Suspense>
    </ProtectedRoute>
  );
}
