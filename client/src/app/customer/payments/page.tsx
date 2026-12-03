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
  ExternalLink,
  Receipt,
  Wallet,
} from 'lucide-react';
import { toast } from 'sonner';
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

const STATUS_TABS = ['all', 'pending', 'paid', 'failed', 'cancelled'] as const;
type StatusTab = (typeof STATUS_TABS)[number];

function MyPaymentsInner() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<StatusTab>('all');

  const load = async () => {
    try {
      setPayments(await api.get<Payment[]>('/payments/my'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const payNow = async (p: Payment) => {
    try {
      const data = await api.post<{ gatewayUrl: string }>(
        `/payments/${p._id}/init`,
      );
      window.location.href = data.gatewayUrl;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Payment init failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const simulate = async (p: Payment) => {
    try {
      await api.post(`/payments/${p._id}/simulate-success`);
      setMessage('Payment marked as paid (demo simulation).');
      toast.success('Payment marked as paid (demo simulation).');
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Simulation failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const retry = async (p: Payment) => {
    try {
      await api.post(`/payments/${p._id}/retry`);
      setMessage('A new payment was created — pay it from this list.');
      toast.success('A new payment was created — pay it from this list.');
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Retry failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const totals = useMemo(() => {
    const paid = payments.filter((p) => p.status === 'paid');
    const pending = payments.filter((p) => p.status === 'pending');
    const paidAmount = paid.reduce((sum, p) => sum + p.amount, 0);
    const codAmount = paid
      .filter((p) => p.gateway === 'cash')
      .reduce((sum, p) => sum + p.amount, 0);
    return { paidCount: paid.length, pending: pending.length, paidAmount, codAmount };
  }, [payments]);

  const filtered = useMemo(
    () =>
      tab === 'all' ? payments : payments.filter((p) => p.status === tab),
    [payments, tab],
  );

  const countFor = (value: StatusTab) =>
    value === 'all'
      ? payments.length
      : payments.filter((p) => p.status === value).length;

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="Billing"
          title="My payments"
          sub="Track your delivery charges, prepaid transactions and cash-on-delivery records."
        />
      </FadeIn>

      {error && <ErrorBox message={error} />}
      {message && <p className="alert-success">{message}</p>}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'All payments',
            value: payments.length,
            sub: 'Transactions on record',
            icon: Receipt,
            tone: 'bg-brand-50 text-brand-600 ring-brand-100',
          },
          {
            label: 'Paid',
            value: `৳${totals.paidAmount}`,
            sub: `${totals.paidCount} completed`,
            icon: CheckCircle2,
            tone: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
          },
          {
            label: 'Pending',
            value: totals.pending,
            sub: 'Awaiting payment',
            icon: Clock,
            tone: 'bg-amber-50 text-amber-600 ring-amber-100',
          },
          {
            label: 'COD cash paid',
            value: `৳${totals.codAmount}`,
            sub: 'Collected at delivery',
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

      <FadeIn delay={0.05}>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-soft">
          {STATUS_TABS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold capitalize transition ${
                tab === value
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-navy-950'
              }`}
            >
              {value}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  tab === value ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {countFor(value)}
              </span>
            </button>
          ))}
        </div>
      </FadeIn>

      {loading ? (
        <SkeletonRows rows={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Receipt className="h-7 w-7" />}
          title={payments.length === 0 ? 'No payments yet' : 'No payments in this view'}
          sub={
            payments.length === 0
              ? 'Payments for your prepaid bookings will show up here.'
              : 'Try a different payment status filter.'
          }
          action={
            payments.length === 0 ? (
              <Link href="/customer/book" className="btn-primary">
                Book a parcel
              </Link>
            ) : (
              <button onClick={() => setTab('all')} className="btn-outline">
                Show all payments
              </button>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((p, i) => {
            const parcel = typeof p.parcel === 'object' ? p.parcel : null;
            return (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.04 }}
                className="card transition hover:border-slate-300 hover:shadow-card-hover"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        p.gateway === 'cash'
                          ? 'bg-accent-50 text-accent-600'
                          : 'bg-brand-50 text-brand-600'
                      }`}
                    >
                      {p.gateway === 'cash' ? (
                        <Wallet className="h-5 w-5" />
                      ) : (
                        <CreditCard className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <p className="break-all font-mono text-sm font-bold text-navy-950">
                        {p.tranId}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {p.gateway === 'cash' ? 'Cash on delivery' : 'SSLCommerz'} ·{' '}
                        {new Date(p.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-extrabold tracking-tight text-navy-950">
                      ৳{p.amount}
                    </span>
                    <PaymentBadge status={p.status} />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>
                      Parcel:{' '}
                      <span className="font-mono font-semibold text-navy-950">
                        {typeof p.parcel === 'object'
                          ? p.parcel.trackingId
                          : p.parcel}
                      </span>
                    </span>
                    {parcel && (
                      <Link
                        href={`/customer/parcels/${parcel._id}`}
                        className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
                      >
                        Open parcel <ExternalLink className="h-3 w-3" />
                      </Link>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.gateway === 'sslcommerz' && p.status === 'pending' && (
                      <>
                        <button onClick={() => payNow(p)} className="btn-primary btn-sm">
                          Pay now <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => simulate(p)} className="btn-outline btn-sm">
                          Simulate payment
                        </button>
                      </>
                    )}
                    {p.gateway === 'sslcommerz' &&
                      (p.status === 'failed' || p.status === 'cancelled') && (
                        <button onClick={() => retry(p)} className="btn-primary btn-sm">
                          Retry payment
                        </button>
                      )}
                    {p.gateway === 'cash' && p.status === 'paid' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" /> Collected
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function MyPaymentsPage() {
  return (
    <ProtectedRoute roles={['customer']}>
      <MyPaymentsInner />
    </ProtectedRoute>
  );
}
