import { useEffect, useState } from 'react';
import { api, type Branch, type User } from '../../api/client.ts';

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [q, setQ] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'operator' as 'operator' | 'admin',
    branch: '',
  });

  const load = async () => {
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (role) params.set('role', role);
      if (status) params.set('status', status);
      setUsers(await api.get<User[]>(`/users?${params.toString()}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load users');
    }
  };

  useEffect(() => {
    api.get<Branch[]>('/branches?includeInactive=true').then(setBranches).catch(() => undefined);
  }, []);

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, role, status]);

  const createStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.post('/users/operators', form);
      setMessage('Staff account created.');
      setForm({ name: '', email: '', password: '', phone: '', role: 'operator', branch: '' });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed');
    }
  };

  const changeUserStatus = async (u: User, s: 'active' | 'suspended' | 'deactivated') => {
    await api.patch(`/users/${u.id}/status`, { status: s });
    await load();
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <div className="space-y-4">
      <h1 className="page-title">Users</h1>
      {error && <p className="alert-error">{error}</p>}
      {message && <p className="alert-success">{message}</p>}

      <form onSubmit={createStaff} className="card">
        <h2 className="font-bold">Create operator / admin</h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <input required value={form.name} onChange={set('name')} placeholder="Full name" className="input" />
          <input required type="email" value={form.email} onChange={set('email')} placeholder="Email" className="input" />
          <input required type="password" minLength={6} value={form.password} onChange={set('password')} placeholder="Password" className="input" />
          <input required value={form.phone} onChange={set('phone')} placeholder="Phone" className="input" />
          <select value={form.role} onChange={set('role')} className="input">
            <option value="operator">Operator</option>
            <option value="admin">Admin</option>
          </select>
          <select value={form.branch} onChange={set('branch')} className="input">
            <option value="">Branch (operators only)…</option>
            {branches.map((b) => (
              <option key={b._id} value={b._id}>{b.name} ({b.code})</option>
            ))}
          </select>
        </div>
        <button className="mt-3 btn-primary btn-sm">
          Create account
        </button>
      </form>

      <div className="flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone…" className="input" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="input">
          <option value="">All roles</option>
          <option value="customer">Customer</option>
          <option value="operator">Operator</option>
          <option value="admin">Admin</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input">
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="deactivated">Deactivated</option>
        </select>
      </div>

      <div className="space-y-2">
        {users.map((u) => (
          <div key={u.id} className="card flex flex-wrap items-center justify-between gap-2 !p-3">
            <div>
              <p className="font-semibold">{u.name} <span className="text-xs text-slate-400">({u.role})</span></p>
              <p className="text-sm text-slate-500">{u.email} · {u.phone}
                {u.branch && typeof u.branch === 'object' ? ` · ${u.branch.name}` : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 text-xs font-semibold ${u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                {u.status}
              </span>
              {u.status === 'active' ? (
                <button onClick={() => changeUserStatus(u, 'suspended')} className="rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">Suspend</button>
              ) : (
                <button onClick={() => changeUserStatus(u, 'active')} className="rounded bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800">Activate</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
