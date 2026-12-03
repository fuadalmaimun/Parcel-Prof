'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Building2,
  Check,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useUserBranch } from '@/hooks/useUserBranch';
import ProtectedRoute from '@/components/ProtectedRoute';
import { FadeIn, PageHeader, Spinner } from '@/components/ui';

export const dynamic = 'force-dynamic';

function ProfileInner() {
  const { user, refresh } = useAuth();
  const branch = useUserBranch(user);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name ?? '');
      setPhone(user.phone ?? '');
    }
  }, [user]);

  if (!user) return <Spinner label="Loading profile…" />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    try {
      await api.patch('/users/me', { name, phone });
      await refresh();
      setMessage('Profile updated.');
      toast.success('Profile updated.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Update failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const initials = user.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <FadeIn>
      <div className="mx-auto max-w-3xl space-y-5">
        <PageHeader
          eyebrow="Your account"
          title="My profile"
          sub="Manage your personal details and review the access tied to your account."
        />

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-6 text-white shadow-xl">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-extrabold ring-1 ring-inset ring-white/15">
              {initials || <UserRound className="h-7 w-7" />}
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-extrabold tracking-tight">
                {user.name}
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-300">
                <Mail className="h-3.5 w-3.5" /> {user.email}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-200 ring-1 ring-inset ring-white/10">
                  <ShieldCheck className="h-3 w-3" /> {user.role}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ring-1 ring-inset ${
                    user.status === 'active'
                      ? 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/20'
                      : 'bg-red-400/15 text-red-300 ring-red-400/20'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {user.status}
                </span>
                {branch && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-slate-200 ring-1 ring-inset ring-white/10">
                    <Building2 className="h-3 w-3" /> {branch.name} ({branch.code})
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="card"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <UserRound className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-bold text-navy-950">Personal details</h2>
              <p className="text-xs text-slate-500">
                Your email and role are managed by ParcelPro and cannot be
                changed here.
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="mt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="label">Full name</span>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input pl-10"
                    placeholder="Your full name"
                  />
                </div>
              </label>
              <label className="block">
                <span className="label">Phone</span>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input pl-10"
                    placeholder="01XXXXXXXXX"
                  />
                </div>
              </label>
            </div>

            <label className="block">
              <span className="label">Email address</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={user.email}
                  readOnly
                  className="input cursor-not-allowed bg-slate-50 pl-10 text-slate-500"
                />
              </div>
              <span className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                <BadgeCheck className="h-3 w-3" /> Contact support to change your
                email address.
              </span>
            </label>

            {message && (
              <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                <Check className="h-4 w-4" /> {message}
              </p>
            )}
            {error && <p className="alert-error text-sm">{error}</p>}

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button className="btn-primary" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" /> Save changes
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </FadeIn>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileInner />
    </ProtectedRoute>
  );
}
