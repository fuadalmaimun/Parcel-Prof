'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
  UserX,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, type Branch, type User } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  SkeletonRows,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

const ROLE_TONE: Record<string, string> = {
  admin: 'bg-violet-50 text-violet-700',
  operator: 'bg-sky-50 text-sky-700',
  customer: 'bg-slate-100 text-slate-600',
};

function AdminUsersInner() {
  const [users, setUsers] = useState<User[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [q, setQ] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'operator' as 'operator' | 'admin',
    branch: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (role) params.set('role', role);
      if (status) params.set('status', status);
      setUsers(await api.get<User[]>(`/users?${params.toString()}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    api
      .get<Branch[]>('/branches?includeInactive=true')
      .then(setBranches)
      .catch(() => undefined);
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
      toast.success('Staff account created.');
      setForm({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'operator',
        branch: '',
      });
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Create failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const changeUserStatus = async (
    u: User,
    s: 'active' | 'suspended' | 'deactivated',
  ) => {
    try {
      await api.patch(`/users/${u.id}/status`, { status: s });
      toast.success(`${u.name} is now ${s}.`);
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Status change failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [key]: e.target.value });

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="People & access"
          title="Users & staff"
          sub="Create operator and admin accounts, and manage access across the network."
        />
      </FadeIn>

      {error && <ErrorBox message={error} />}
      {message && <p className="alert-success">{message}</p>}

      <FadeIn delay={0.05}>
        <form onSubmit={createStaff} className="card">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <UserPlus className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-bold text-navy-950">Create operator / admin</h2>
              <p className="text-xs text-slate-500">
                Customers register themselves. Staff accounts are created here.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="label">Full name</span>
              <input
                required
                value={form.name}
                onChange={set('name')}
                placeholder="Full name"
                className="input"
              />
            </label>
            <label className="block">
              <span className="label">Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="name@parcelpro.test"
                className="input"
              />
            </label>
            <label className="block">
              <span className="label">Password</span>
              <input
                required
                type="password"
                minLength={6}
                value={form.password}
                onChange={set('password')}
                placeholder="Min 6 characters"
                className="input"
              />
            </label>
            <label className="block">
              <span className="label">Phone</span>
              <input
                required
                value={form.phone}
                onChange={set('phone')}
                placeholder="01XXXXXXXXX"
                className="input"
              />
            </label>
            <label className="block">
              <span className="label">Role</span>
              <select value={form.role} onChange={set('role')} className="input">
                <option value="operator">Operator</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <label className="block">
              <span className="label">Branch (operators only)</span>
              <select value={form.branch} onChange={set('branch')} className="input">
                <option value="">No branch assigned…</option>
                {branches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button className="btn-primary btn-sm mt-4">
            <UserPlus className="h-4 w-4" /> Create account
          </button>
        </form>
      </FadeIn>

      <FadeIn delay={0.08}>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-card lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, email or phone…"
              className="input pl-10"
            />
          </div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="input lg:w-40"
            aria-label="Filter by role"
          >
            <option value="">All roles</option>
            <option value="customer">Customer</option>
            <option value="operator">Operator</option>
            <option value="admin">Admin</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input lg:w-44"
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="deactivated">Deactivated</option>
          </select>
          {(q || role || status) && (
            <button
              type="button"
              onClick={() => {
                setQ('');
                setRole('');
                setStatus('');
              }}
              className="btn-ghost btn-sm"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>
      </FadeIn>

      {loading ? (
        <SkeletonRows rows={6} />
      ) : users.length === 0 ? (
        <EmptyState
          icon={<Users className="h-7 w-7" />}
          title="No users found"
          sub="Try a different search term, role or status filter."
          action={
            (q || role || status) && (
              <button
                onClick={() => {
                  setQ('');
                  setRole('');
                  setStatus('');
                }}
                className="btn-outline"
              >
                Clear filters
              </button>
            )
          }
        />
      ) : (
        <>
          <p className="text-xs font-medium text-slate-500">
            Showing <span className="font-bold text-navy-950">{users.length}</span>{' '}
            account{users.length === 1 ? '' : 's'}
          </p>

          <div className="table-shell hidden md:block">
            <div className="overflow-x-auto">
              <table className="data-table min-w-[860px]">
                <thead>
                  <tr>
                    <th>Account</th>
                    <th>Role</th>
                    <th>Branch</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <motion.tr
                      key={u.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.03 }}
                    >
                      <td>
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-navy-900 text-[10px] font-bold text-white">
                            {u.name
                              .split(' ')
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join('')
                              .toUpperCase()}
                          </span>
                          <div>
                            <p className="font-semibold text-navy-950">{u.name}</p>
                            <p className="text-[11px] text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-[10px] font-bold capitalize ${
                            ROLE_TONE[u.role] ?? 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="text-xs text-slate-600">
                        {u.branch && typeof u.branch === 'object'
                          ? u.branch.name
                          : '—'}
                      </td>
                      <td className="text-xs text-slate-600">{u.phone}</td>
                      <td>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold capitalize ${
                            u.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {u.status}
                        </span>
                      </td>
                      <td>
                        <div className="flex justify-end">
                          {u.status === 'active' ? (
                            <button
                              onClick={() => changeUserStatus(u, 'suspended')}
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-700 transition hover:bg-amber-100"
                            >
                              <UserX className="h-3.5 w-3.5" /> Suspend
                            </button>
                          ) : (
                            <button
                              onClick={() => changeUserStatus(u, 'active')}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-100"
                            >
                              <ShieldCheck className="h-3.5 w-3.5" /> Activate
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3 md:hidden">
            {users.map((u, i) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i, 6) * 0.04 }}
                className="card !p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-navy-950">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </div>
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-[10px] font-bold capitalize ${
                      ROLE_TONE[u.role] ?? 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {u.role}
                  </span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <Building2 className="h-3.5 w-3.5" />
                  {u.branch && typeof u.branch === 'object'
                    ? u.branch.name
                    : 'No branch'} · {u.phone}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold capitalize ${
                      u.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {u.status}
                  </span>
                  {u.status === 'active' ? (
                    <button
                      onClick={() => changeUserStatus(u, 'suspended')}
                      className="btn-sm rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-700"
                    >
                      Suspend
                    </button>
                  ) : (
                    <button
                      onClick={() => changeUserStatus(u, 'active')}
                      className="btn-sm rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700"
                    >
                      Activate
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <ProtectedRoute roles={['admin']}>
      <AdminUsersInner />
    </ProtectedRoute>
  );
}
