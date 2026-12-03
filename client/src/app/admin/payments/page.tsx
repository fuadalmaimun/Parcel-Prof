'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  Search,
  Wallet,
  X,
} from 'lucide-react';
import { api, type Payment } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  PaymentBadge,
  SkeletonRows,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

function AdminPaymentsInner() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get<Payment[]>(`/payments${status ? `?status=${status}` : ''}`)
      .then(setPayments)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load payments'))
      .finally(() => setLoading(false));
  }, [status]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return payments;
    return payments.filter((p) => {
      const parcel =
        typeof p.parcel === 'object' ? p.parcel.trackingId : p.parcel;
      const user = typeof p.user === 'object' ? `${p.user.name} ${p.user.email}` : p.user;
      return `${p.tranId} ${parcel} ${user}`.toLowerCase().includes(term);
    });
  }, [payments, q]);

  const totals = useMemo(() => {
    const paid = filtered.filter((p) => p.status === 'paid');
    const pending = filtered.filter((p) => p.status === 'pending');
    const cod = filtered.filter((p) => p.gateway === 'cash');
    return {
      amount: filtered.reduce((sum, p) => sum + p.amount, 0),
      paidAmount: paid.reduce((sum, p) => sum + p.amount, 0),
      pendingCount: pending.length,
      codCount: cod.length,
    };
  }, [filtered]);

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="Finance"
          title="All payments"
          sub="Prepaid gateway transactions and cash-on-delivery records across the network."
        />
      </FadeIn>

      {error && <ErrorBox message={error} />}

      {!loading && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Transactions in view',
              value: filtered.length,
              sub: `৳${totals.amount} total value`,
              icon: CreditCard,
              tone: 'bg-brand-50 text-brand-600 ring-brand-100',
            },
            {
              label: 'Paid amount',
              value: `৳${totals.paidAmount}`,
              sub: 'Settled payments',
              icon: CheckCircle2,
              tone: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
            },
            {
              label: 'Pending',
              value: totals.pendingCount,
              sub: 'Awaiting settlement',
              icon: Clock,
              tone: 'bg-amber-50 text-amber-600 ring-amber-100',
            },
            {
              label: 'COD records',
              value: totals.codCount,
              sub: 'Cash on delivery',
              icon: Banknote,
              tone: 'bg-accent-50 text-accent-600 ring-accent-100',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="card flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold text-slate-500">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy-950">
                    {card.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{card.sub}</p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${card.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            );
          })}
        </div>
      )}

      <FadeIn delay={0.05}>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-card lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search transaction, parcel or customer…"
              className="input pl-10"
            />
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input lg:w-48"
            aria-label="Filter by payment status"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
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
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Wallet className="h-7 w-7" />}
          title="No payments found"
          sub="Try a different status or search term."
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
          <p className="text-xs font-medium text-slate-500">
            Showing{' '}
            <span className="font-bold text-navy-950">{filtered.length}</span>{' '}
            transaction{filtered.length === 1 ? '' : 's'}
          </p>

          <div className="table-shell hidden md:block">
            <div className="overflow-x-auto">
              <table className="data-table min-w-[900px]">
                <thead>
                  <tr>
                    <th>Transaction</th>
                    <th>Parcel</th>
                    <th>Customer</th>
                    <th>Gateway</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => {
                    const parcel = typeof p.parcel === 'object' ? p.parcel : null;
                    return (
                      <motion.tr
                        key={p._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.03 }}
                      >
                        <td>
                          <span className="break-all font-mono text-xs font-semibold text-navy-950">
                            {p.tranId}
                          </span>
                        </td>
                        <td>
                          {parcel ? (
                            <Link
                              href={`/admin/parcels/${parcel._id}`}
                              className="font-mono text-xs font-bold text-brand-600 hover:text-brand-700"
                            >
                              {parcel.trackingId}
                            </Link>
                          ) : (
                            <span className="text-xs text-slate-500">
                              {typeof p.parcel === 'object'
                                ? p.parcel.trackingId
                                : p.parcel}
                            </span>
                          )}
                        </td>
                        <td className="text-xs text-slate-600">
                          {typeof p.user === 'object' ? (
                            <span>
                              <span className="block font-semibold text-navy-950">
                                {p.user.name}
                              </span>
                              <span className="block text-[11px] text-slate-400">
                                {p.user.email}
                              </span>
                            </span>
                          ) : (
                            p.user
                          )}
                        </td>
                        <td>
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                              p.gateway === 'cash' ? 'text-accent-700' : 'text-navy-950'
                            }`}
                          >
                            {p.gateway === 'cash' ? (
                              <Banknote className="h-3.5 w-3.5" />
                            ) : (
                              <CreditCard className="h-3.5 w-3.5" />
                            )}
                            {p.gateway === 'cash' ? 'Cash' : 'SSLCommerz'}
                          </span>
                        </td>
                        <td className="font-bold text-navy-950">৳{p.amount}</td>
                        <td className="whitespace-nowrap text-xs text-slate-500">
                          {new Date(p.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <PaymentBadge status={p.status} />
                        </td>
                        <td>
                          {parcel && (
                            <Link
                              href={`/admin/parcels/${parcel._id}`}
                              className="inline-flex rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand-600"
                              aria-label={`Open ${parcel.trackingId}`}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Link>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3 md:hidden">
            {filtered.map((p, i) => {
              const parcel = typeof p.parcel === 'object' ? p.parcel : null;
              return (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.04 }}
                  className="card !p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="break-all font-mono text-xs font-semibold text-navy-950">
                      {p.tranId}
                    </span>
                    <PaymentBadge status={p.status} />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="text-xs text-slate-500">
                      {p.gateway === 'cash' ? 'Cash on delivery' : 'SSLCommerz'} ·{' '}
                      {typeof p.user === 'object' ? p.user.name : p.user}
                    </p>
                    <span className="text-lg font-extrabold text-navy-950">
                      ৳{p.amount}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] text-slate-400">
                      {typeof p.parcel === 'object'
                        ? p.parcel.trackingId
                        : p.parcel}{' '}
                      ·{' '}
                      {new Date(p.createdAt).toLocaleDateString()}
                    </span>
                    {parcel && (
                      <Link
                        href={`/admin/parcels/${parcel._id}`}
                        className="btn-outline btn-sm"
                      >
                        Open parcel
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminPaymentsPage() {
  return (
    <ProtectedRoute roles={['admin']}>
      <AdminPaymentsInner />
    </ProtectedRoute>
  );
}
