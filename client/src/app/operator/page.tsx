'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Inbox,
  MapPin,
  PackageCheck,
  Target,
  Truck,
} from 'lucide-react';
import { api, type Parcel } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useUserBranch } from '@/hooks/useUserBranch';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  SkeletonGrid,
  StatCard,
  StatusBadge,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

interface OpStats {
  atBranchNow: number;
  incoming: number;
  bookedHere: number;
  destinedHere: number;
  delivered: number;
  failed: number;
}

function OperatorDashboardInner() {
  const { user } = useAuth();
  const branch = useUserBranch(user);
  const [stats, setStats] = useState<OpStats | null>(null);
  const [recent, setRecent] = useState<Parcel[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get<OpStats>('/parcels/operator/stats'),
      api.get<Parcel[]>('/parcels?view=at-branch-now'),
    ])
      .then(([s, r]) => {
        setStats(s);
        setRecent(r.slice(0, 8));
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load dashboard'));
  }, []);

  if (error) return <ErrorBox message={error} />;
  if (!stats) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Branch operations"
          title="Branch dashboard"
          sub="Loading your branch…"
        />
        <SkeletonGrid count={6} />
      </div>
    );
  }

  const cards: {
    label: string;
    value: number;
    to: string;
    icon: React.ReactNode;
    tone: 'brand' | 'emerald' | 'amber' | 'red' | 'violet' | 'sky';
  }[] = [
    {
      label: 'At my branch now',
      value: stats.atBranchNow,
      to: '/operator/parcels?view=at-branch-now',
      icon: <MapPin className="h-5 w-5" />,
      tone: 'brand',
    },
    {
      label: 'Incoming',
      value: stats.incoming,
      to: '/operator/parcels?view=incoming',
      icon: <Truck className="h-5 w-5" />,
      tone: 'sky',
    },
    {
      label: 'Booked here',
      value: stats.bookedHere,
      to: '/operator/parcels?view=booked-here',
      icon: <ClipboardList className="h-5 w-5" />,
      tone: 'violet',
    },
    {
      label: 'Destined here',
      value: stats.destinedHere,
      to: '/operator/parcels?view=destined-here',
      icon: <Target className="h-5 w-5" />,
      tone: 'amber',
    },
    {
      label: 'Delivered',
      value: stats.delivered,
      to: '/operator/parcels',
      icon: <CheckCircle2 className="h-5 w-5" />,
      tone: 'emerald',
    },
    {
      label: 'Failed',
      value: stats.failed,
      to: '/operator/parcels',
      icon: <AlertTriangle className="h-5 w-5" />,
      tone: 'red',
    },
  ];

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          eyebrow="Branch operations"
          title="Branch dashboard"
          sub={
            branch
              ? `${branch.name} (${branch.code}) — receive, send, deliver and retry parcels.`
              : 'Parcels at your branch — receive, send, deliver, and retry failed ones.'
          }
          actions={
            <Link href="/operator/parcels" className="btn-primary btn-sm">
              All branch parcels <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
      </FadeIn>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
          >
            <StatCard
              icon={c.icon}
              tone={c.tone}
              label={c.label}
              value={c.value}
              to={c.to}
            />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <FadeIn delay={0.12} className="lg:col-span-2">
          <div className="card h-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="section-title flex items-center gap-2">
                  <PackageCheck className="h-4 w-4 text-brand-600" /> Parcels at
                  my branch now
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  The latest shipments waiting for your team.
                </p>
              </div>
              <Link
                href="/operator/parcels?view=at-branch-now"
                className="text-xs font-bold text-brand-600 hover:text-brand-700"
              >
                View all
              </Link>
            </div>

            {recent.length === 0 ? (
              <div className="mt-4">
                <EmptyState
                  icon={<Inbox className="h-7 w-7" />}
                  title="Nothing at your branch right now"
                  sub="New parcels booked from or headed to your branch will show up here."
                />
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100">
                {recent.map((p) => (
                  <li key={p._id}>
                    <Link
                      href={`/operator/parcels/${p._id}`}
                      className="group flex flex-wrap items-center justify-between gap-2 py-3.5 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500 transition group-hover:bg-brand-50 group-hover:text-brand-600">
                          <PackageCheck className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-mono text-xs font-bold text-navy-950">
                            {p.trackingId}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {p.originBranch.name} → {p.destinationBranch.name}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={p.status} />
                        <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-brand-600" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 to-brand-900 p-5 text-white shadow-card">
              <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
              <div className="relative">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  <Building2 className="h-5 w-5 text-brand-200" />
                </span>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">
                  Your branch
                </p>
                <p className="mt-1 text-lg font-extrabold">
                  {branch ? branch.name : 'Branch not assigned'}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {branch
                    ? `${branch.district} — ${branch.code}`
                    : 'Contact an administrator to be assigned to a branch.'}
                </p>
                <div className="mt-4 space-y-1.5">
                  {[
                    { label: 'Incoming parcels', href: '/operator/parcels?view=incoming' },
                    { label: 'Booked here', href: '/operator/parcels?view=booked-here' },
                    { label: 'Destined here', href: '/operator/parcels?view=destined-here' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 ring-1 ring-inset ring-white/10 transition hover:bg-white/10 hover:text-white"
                    >
                      {link.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="section-title">Operator tips</h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-500">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  Receive booked parcels at origin before dispatching them.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  Same-branch parcels can go straight out for delivery.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  COD deliveries need the full cash amount recorded.
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

export default function OperatorDashboardPage() {
  return (
    <ProtectedRoute roles={['operator']}>
      <OperatorDashboardInner />
    </ProtectedRoute>
  );
}
