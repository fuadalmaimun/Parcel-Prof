'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  MapPin,
  Navigation,
  Search,
  X,
} from 'lucide-react';
import { api, type Branch } from '@/lib/api';
import {
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  SectionHeading,
  SkeletonCard,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await api.get<Branch[]>(
          `/branches${q ? `?q=${encodeURIComponent(q)}` : ''}`,
        );
        setBranches(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load branches');
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [q]);

  const divisions = useMemo(
    () => new Set(branches.map((branch) => branch.division)).size,
    [branches],
  );

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 py-8 text-white shadow-xl sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-brand-100">
                <Navigation className="h-3.5 w-3.5" /> Nationwide network
              </p>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Our branches
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                Find the ParcelPro branch nearest to you. Drop off, collect or
                send a parcel from any of our locations across Bangladesh.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                <p className="text-2xl font-extrabold">{loading ? '—' : branches.length}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Branches
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                <p className="text-2xl font-extrabold">{loading ? '—' : divisions}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Divisions
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-card sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, code, area or district…"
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
              <span className="font-bold text-navy-950">{branches.length}</span>{' '}
              branch{branches.length === 1 ? '' : 'es'}
            </span>
          )}
        </div>
      </FadeIn>

      {error && <ErrorBox message={error} />}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : branches.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-7 w-7" />}
          title="No branches match your search"
          sub="Try a different name, code, area or district."
          action={
            q && (
              <button onClick={() => setQ('')} className="btn-outline">
                Clear search
              </button>
            )
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b, i) => (
            <motion.div
              key={b._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(i, 6) * 0.05 }}
              className="group card flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-brand-700 text-white shadow-soft transition group-hover:scale-105">
                  <Building2 className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-bold text-slate-600 ring-1 ring-inset ring-slate-100">
                  {b.code}
                </span>
              </div>
              <h2 className="mt-3 font-bold text-navy-950">{b.name}</h2>
              <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-500">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                {b.area}, {b.district}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {b.division} Division
              </p>
              <p className="mt-3 flex-1 rounded-xl bg-slate-50 px-3 py-2.5 text-xs leading-relaxed text-slate-500">
                {b.address}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
                    b.active ? 'text-emerald-600' : 'text-red-600'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {b.active ? 'Open for service' : 'Temporarily closed'}
                </span>
                <Link
                  href="/customer/book"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:text-brand-700"
                >
                  Send here <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <FadeIn delay={0.1}>
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-50" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Navigation className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-bold text-navy-950">
                  Not sure which branch to use?
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Track a parcel or check delivery pricing before you book.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/track" className="btn-outline btn-sm">
                Track parcel
              </Link>
              <Link href="/fee" className="btn-primary btn-sm">
                Calculate fee <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
