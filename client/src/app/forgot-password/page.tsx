'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import AuthShell from '@/components/AuthShell';
import { FadeIn } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [requesting, setRequesting] = useState(false);
  const [resetting, setResetting] = useState(false);

  const requestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setRequesting(true);
    try {
      const data = await api.post<{ resetToken: string | null }>(
        '/auth/forgot-password',
        { email },
      );
      setMessage('If an account exists for this email, a reset link has been sent.');
      if (data.resetToken) {
        setToken(data.resetToken);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Request failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setRequesting(false);
    }
  };

  const doReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResetting(true);
    try {
      await api.post('/auth/reset-password', { token, newPassword });
      setMessage('Password reset successfully — you can log in now.');
      toast.success('Password reset successfully — you can log in now.');
      setToken('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Reset failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setResetting(false);
    }
  };

  return (
    <FadeIn>
      <AuthShell
        badge="Account recovery"
        title="Forgot your password?"
        subtitle="Enter your account email and we will start the reset process."
      >
        <form onSubmit={requestReset} className="space-y-4">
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

          {message && (
            <p className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              {message}
            </p>
          )}
          {error && <p className="alert-error text-sm">{error}</p>}

          <button className="btn-primary w-full" disabled={requesting}>
            {requesting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" /> Send reset link
              </>
            )}
          </button>
        </form>

        {token && (
          <form onSubmit={doReset} className="mt-6 space-y-4 border-t border-slate-100 pt-5">
            <div className="flex items-start gap-2 rounded-xl border border-brand-100 bg-brand-50/60 p-3 text-[11px] leading-relaxed text-brand-800">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Demo mode: no email is sent yet, so your reset token is shown
              below. Keep it and choose a new password.
            </div>
            <label className="block">
              <span className="label">Reset token</span>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="input pl-10 font-mono text-xs"
                />
              </div>
            </label>
            <label className="block">
              <span className="label">New password</span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="input pl-10"
                  placeholder="Min 6 characters"
                  autoComplete="new-password"
                />
              </div>
            </label>
            <button
              className="btn bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 w-full"
              disabled={resetting}
            >
              {resetting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Resetting…
                </>
              ) : (
                <>
                  <KeyRound className="h-4 w-4" /> Reset password
                </>
              )}
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-sm text-slate-500">
          <Link
            href="/login"
            className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to login
          </Link>
        </p>
      </AuthShell>
    </FadeIn>
  );
}
