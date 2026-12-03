import { useState } from 'react';
import { api } from '../../api/client.ts';
import { useAuth } from '../../context/AuthContext.tsx';

export default function Profile() {
  const { user, refresh } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!user) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.patch('/users/me', { name, phone });
      await refresh();
      setMessage('Profile updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    }
  };

  return (
    <div className="card mx-auto max-w-md">
      <h1 className="page-title">My profile</h1>
      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between"><dt className="text-slate-500">Email</dt><dd>{user.email}</dd></div>
        <div className="flex justify-between"><dt className="text-slate-500">Role</dt><dd>{user.role}</dd></div>
        <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd>{user.status}</dd></div>
        {user.branch && typeof user.branch === 'object' && (
          <div className="flex justify-between"><dt className="text-slate-500">Branch</dt><dd>{user.branch.name} ({user.branch.code})</dd></div>
        )}
      </dl>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <label className="block text-sm">
          Full name
          <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
        </label>
        <label className="block text-sm">
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
        </label>
        {message && <p className="alert-success text-sm">{message}</p>}
        {error && <p className="alert-error text-sm">{error}</p>}
        <button className="btn-primary w-full">
          Save changes
        </button>
      </form>
    </div>
  );
}
