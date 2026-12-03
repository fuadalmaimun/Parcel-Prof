'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  UserRound,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, type Branch } from '@/lib/api';
import { dashboardPathFor, useAuth } from '@/context/AuthContext';
import GoogleSignInButton from '@/components/GoogleSignInButton';
import AuthShell from '@/components/AuthShell';
import { FadeIn } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default function RegisterPage() {
  const { register, googleLogin } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer' as 'customer' | 'operator',
    branch: '',
  });
  const [branches, setBranches] = useState<Branch[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (form.role !== 'operator') return;
    api
      .get<Branch[]>('/branches')
      .then(setBranches)
      .catch(() => toast.error('Could not load branches'));
  }, [form.role]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.role === 'operator' && !form.branch) {
      const msg = 'Please select your branch';
      setError(msg);
      toast.error(msg);
      return;
    }
    setBusy(true);
    try {
      const user = await register(
        form.role === 'operator'
          ? { ...form }
          : {
              name: form.name,
              email: form.email,
              password: form.password,
              phone: form.phone,
              role: 'customer' as const,
            },
      );
      toast.success(`Welcome to ParcelPro, ${user.name}!`);
      router.push(dashboardPathFor(user.role));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async (idToken: string) => {
    setError('');
    try {
      const user = await googleLogin(idToken);
      toast.success(`Welcome, ${user.name}!`);
      router.push(dashboardPathFor(user.role));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [key]: e.target.value });

  return (
    <FadeIn>
      <AuthShell
        badge="Create account"
        title="Start sending with ParcelPro"
        subtitle="Free for customers. Join as a branch operator if you work at a branch."
      >
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
          {(
            [
              { value: 'customer', label: 'Customer', sub: 'Book & track parcels' },
              { value: 'operator', label: 'Operator', sub: 'Work at a branch' },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={`relative cursor-pointer rounded-xl border p-3.5 text-left transition ${
                form.role === option.value
                  ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/15'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <input
                type="radio"
                name="role"
                value={option.value}
                checked={form.role === option.value}
                onChange={() => setForm({ ...form, role: option.value })}
                className="sr-only"
              />
              <span className="flex items-center gap-2 text-sm font-bold text-navy-950">
                <Users className="h-4 w-4 text-brand-600" />
                {option.label}
              </span>
              <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
                {option.sub}
              </span>
            </label>
          ))}
        </div>

        {form.role === 'operator' && (
          <label className="mt-4 block">
            <span className="label">Your branch</span>
            <div className="relative">
              <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                required
                value={form.branch}
                onChange={set('branch')}
                className="input pl-10"
              >
                <option value="">Select branch…</option>
                {branches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
            </div>
          </label>
        )}

        <form onSubmit={submit} className="mt-4 space-y-4">
          <label className="block">
            <span className="label">Full name</span>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                required
                value={form.name}
                onChange={set('name')}
                className="input pl-10"
                placeholder="Your full name"
                autoComplete="name"
              />
            </div>
          </label>

          <label className="block">
            <span className="label">Email address</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={form.email}
                onChange={set('email')}
                className="input pl-10"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
          </label>

          <label className="block">
            <span className="label">Phone</span>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                required
                value={form.phone}
                onChange={set('phone')}
                className="input pl-10"
                placeholder="01XXXXXXXXX"
                autoComplete="tel"
              />
            </div>
          </label>

          <label className="block">
            <span className="label">Password (min 6 characters)</span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={form.password}
                onChange={set('password')}
                className="input px-10"
                placeholder="Create a password"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </label>

          {error && <p className="alert-error text-sm">{error}</p>}

          <button className="btn-primary w-full" disabled={busy}>
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Creating account…
              </>
            ) : (
              <>
                Create account <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          or continue with
          <span className="h-px flex-1 bg-slate-200" />
        </div>
        <GoogleSignInButton onToken={handleGoogle} />

        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Login
          </Link>
        </p>
      </AuthShell>
    </FadeIn>
  );
}
