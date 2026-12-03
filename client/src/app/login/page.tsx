'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { dashboardPathFor, useAuth } from '@/context/AuthContext';
import GoogleSignInButton from '@/components/GoogleSignInButton';
import AuthShell from '@/components/AuthShell';
import { FadeIn } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  const { login, googleLogin } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
      router.push(dashboardPathFor(user.role));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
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

  return (
    <FadeIn>
      <AuthShell
        badge="Welcome back"
        title="Login to ParcelPro"
        subtitle="Access your parcels, payments and branch tools."
      >
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="label">Email address</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input pl-10"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
          </label>

          <label className="block">
            <span className="label flex items-center justify-between">
              Password
              <Link
                href="/forgot-password"
                className="text-[11px] font-semibold normal-case tracking-normal text-brand-600 hover:text-brand-700"
              >
                Forgot password?
              </Link>
            </span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input px-10"
                placeholder="Your password"
                autoComplete="current-password"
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
                <Loader2 className="h-4 w-4 animate-spin" /> Logging in…
              </>
            ) : (
              <>
                Login <ArrowRight className="h-4 w-4" />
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
          New to ParcelPro?{' '}
          <Link href="/register" className="font-semibold text-brand-600 hover:text-brand-700">
            Create an account
          </Link>
        </p>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] leading-relaxed text-slate-500">
          <p className="font-bold text-slate-700">Demo accounts</p>
          <div className="mt-1.5 grid gap-1">
            <p>
              <span className="font-semibold text-slate-600">Customer:</span>{' '}
              customer@parcelpro.test / Customer123!
            </p>
            <p>
              <span className="font-semibold text-slate-600">Operator:</span>{' '}
              op.dhaka@parcelpro.test / Operator123!
            </p>
            <p>
              <span className="font-semibold text-slate-600">Admin:</span>{' '}
              admin@parcelpro.test / Admin123!
            </p>
          </div>
        </div>
      </AuthShell>
    </FadeIn>
  );
}
