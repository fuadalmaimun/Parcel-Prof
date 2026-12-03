import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client.ts';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const requestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const data = await api.post<{ resetToken: string | null }>('/auth/forgot-password', { email });
      setMessage('If an account exists for this email, a reset link has been sent.');
      if (data.resetToken) {
        setToken(data.resetToken);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    }
  };

  const doReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/reset-password', { token, newPassword });
      setMessage('Password reset successfully — you can log in now.');
      setToken('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed');
    }
  };

  return (
    <div className="card mx-auto max-w-md">
      <h1 className="page-title">Forgot password</h1>
      <form onSubmit={requestReset} className="mt-4 space-y-3">
        <label className="block text-sm">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />
        </label>
        {message && <p className="alert-success text-sm">{message}</p>}
        {error && <p className="alert-error text-sm">{error}</p>}
        <button className="btn-primary w-full">
          Send reset link
        </button>
      </form>

      {token && (
        <form onSubmit={doReset} className="mt-6 space-y-3 border-t pt-4">
          <p className="text-sm text-slate-500">
            Demo mode: no email is sent yet, so your reset token is shown here.
            Paste it below with a new password.
          </p>
          <label className="block text-sm">
            Reset token
            <input
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="input font-mono text-xs"
            />
          </label>
          <label className="block text-sm">
            New password
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="input"
            />
          </label>
          <button className="w-full rounded bg-emerald-600 py-2 font-semibold text-white">
            Reset password
          </button>
        </form>
      )}
      <p className="mt-4 text-sm">
        <Link to="/login" className="text-brand-600 hover:underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
