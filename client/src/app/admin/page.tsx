'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BarChart3,
  Building2,
  CreditCard,
  Package,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { api, STATUS_LABELS, STATUS_ORDER } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  CountUp,
  ErrorBox,
  FadeIn,
  PageHeader,
  SkeletonGrid,
  StatCard,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

interface AdminStats {
  users: {
    total: number;
    byRole: Record<string, number>;
    byStatus: Record<string, number>;
  };
  branches: { total: number; active: number };
  parcels: { total: number; byStatus: Record<string, number> };
  payments: {
    total: number;
    byStatus: Record<string, number>;
    paidAmount: number;
  };
  codCollectedTotal: number;
}

const STATUS_BAR_TONE: Record<string, string> = {
  booked: 'bg-slate-400',
  received_at_origin: 'bg-sky-500',
  in_transit: 'bg-brand-500',
  received_at_destination: 'bg-violet-500',
  out_for_delivery: 'bg-amber-500',
  delivered: 'bg-emerald-500',
  failed: 'bg-red-500',
  cancelled: 'bg-slate-300',
};

function AdminDashboardInner() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<AdminStats>('/admin/stats')
      .then(setStats)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load stats'));
  }, []);

  if (error) return <ErrorBox message={error} />;
  if (!stats) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Control center"
          title="Admin overview"
          sub="Loading your operational snapshot…"
        />
        <SkeletonGrid count={6} />
      </div>
    );
  }

  const cards = [
    {
      icon: <Users className="h-5 w-5" />,
      tone: 'brand' as const,
      label: 'Total users',
      value: <CountUp value={stats.users.total} />,
      sub: `customers ${stats.users.byRole.customer ?? 0} · operators ${stats.users.byRole.operator ?? 0} · admins ${stats.users.byRole.admin ?? 0}`,
      to: '/admin/users',
    },
    {
      icon: <Building2 className="h-5 w-5" />,
      tone: 'sky' as const,
      label: 'Branches',
      value: <CountUp value={stats.branches.total} />,
      sub: `${stats.branches.active} active across the network`,
      to: '/admin/branches',
    },
    {
      icon: <Package className="h-5 w-5" />,
      tone: 'violet' as const,
      label: 'Total parcels',
      value: <CountUp value={stats.parcels.total} />,
      sub: `delivered ${stats.parcels.byStatus.delivered ?? 0} · in transit ${stats.parcels.byStatus.in_transit ?? 0}`,
      to: '/admin/parcels',
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      tone: 'emerald' as const,
      label: 'Payments',
      value: <CountUp value={stats.payments.total} />,
      sub: `paid ৳${stats.payments.paidAmount} · pending ${stats.payments.byStatus.pending ?? 0}`,
      to: '/admin/payments',
    },
    {
      icon: <Banknote className="h-5 w-5" />,
      tone: 'amber' as const,
      label: 'COD cash collected',
      value: <>৳<CountUp value={stats.codCollectedTotal} /></>,
      sub: 'Collected by riders at delivery',
      to: '/admin/payments',
    },
    {
      icon: <AlertTriangle className="h-5 w-5" />,
      tone: 'red' as const,
      label: 'Failed parcels',
      value: <CountUp value={stats.parcels.byStatus.failed ?? 0} />,
      sub: `cancelled ${stats.parcels.byStatus.cancelled ?? 0}`,
      to: '/admin/parcels',
    },
  ];

  const statusKeys = [
    ...STATUS_ORDER,
    'failed',
    'cancelled',
  ] as const;
  const totalParcels = Math.max(stats.parcels.total, 1);

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          eyebrow="Control center"
          title="Admin overview"
          sub="Everything happening across ParcelPro — users, network, parcels and payments at a glance."
          actions={
            <>
              <Link href="/admin/parcels" className="btn-outline btn-sm">
                All parcels <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/admin/users" className="btn-primary btn-sm">
                Create staff <Users className="h-3.5 w-3.5" />
              </Link>
            </>
          }
        />
      </FadeIn>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <StatCard
              icon={card.icon}
              tone={card.tone}
              label={card.label}
              value={card.value}
              sub={card.sub}
              to={card.to}
            />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <FadeIn delay={0.1} className="lg:col-span-2">
          <div className="card h-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="section-title flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-brand-600" /> Parcel pipeline
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Live distribution of every parcel by its current status.
                </p>
              </div>
              <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-500 ring-1 ring-inset ring-slate-100">
                {stats.parcels.total} total
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {statusKeys.map((status) => {
                const count = stats.parcels.byStatus[status] ?? 0;
                const percent = Math.round((count / totalParcels) * 100);
                return (
                  <div key={status}>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold text-slate-600">
                        {STATUS_LABELS[status]}
                      </span>
                      <span className="font-bold text-navy-950">
                        {count}{' '}
                        <span className="font-medium text-slate-400">({percent}%)</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className={`h-full rounded-full ${STATUS_BAR_TONE[status] ?? 'bg-slate-400'}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="space-y-4">
            <div className="card">
              <h2 className="section-title flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-brand-600" /> Payments snapshot
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Paid amount</dt>
                  <dd className="font-extrabold text-emerald-600">
                    ৳{stats.payments.paidAmount}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Pending</dt>
                  <dd className="font-semibold text-navy-950">
                    {stats.payments.byStatus.pending ?? 0}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Failed</dt>
                  <dd className="font-semibold text-navy-950">
                    {stats.payments.byStatus.failed ?? 0}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <dt className="flex items-center gap-1.5 text-slate-500">
                    <Wallet className="h-3.5 w-3.5" /> COD collected
                  </dt>
                  <dd className="font-extrabold text-navy-950">
                    ৳{stats.codCollectedTotal}
                  </dd>
                </div>
              </dl>
              <Link
                href="/admin/payments"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700"
              >
                View all payments <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 to-brand-900 p-5 text-white shadow-card">
              <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
              <div className="relative">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  <ShieldCheck className="h-4 w-4 text-brand-200" />
                </span>
                <p className="mt-3 text-sm font-bold">Operations quick links</p>
                <div className="mt-3 space-y-1.5">
                  {[
                    { label: 'Manage branches', href: '/admin/branches' },
                    { label: 'Manage users', href: '/admin/users' },
                    { label: 'Review parcels', href: '/admin/parcels' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 ring-1 ring-inset ring-white/10 transition hover:bg-white/10 hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute roles={['admin']}>
      <AdminDashboardInner />
    </ProtectedRoute>
  );
}
