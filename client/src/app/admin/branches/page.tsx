'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  MapPin,
  Plus,
  Power,
  PowerOff,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, type Branch } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  ConfirmDialog,
  EmptyState,
  ErrorBox,
  FadeIn,
  PageHeader,
  SkeletonCard,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

const EMPTY_FORM = {
  code: '',
  name: '',
  district: '',
  division: '',
  address: '',
  area: '',
};

const FORM_FIELDS = [
  { key: 'code', label: 'Branch code', placeholder: 'e.g. DHK-HQ' },
  { key: 'name', label: 'Branch name', placeholder: 'Dhaka HQ' },
  { key: 'district', label: 'District', placeholder: 'Dhaka' },
  { key: 'division', label: 'Division', placeholder: 'Dhaka' },
  { key: 'address', label: 'Street address', placeholder: 'House 12, Road 5' },
  { key: 'area', label: 'Area', placeholder: 'Dhanmondi' },
] as const;

function AdminBranchesInner() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [toDelete, setToDelete] = useState<Branch | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    try {
      setBranches(await api.get<Branch[]>('/branches?includeInactive=true'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load branches');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.post('/branches', form);
      setForm(EMPTY_FORM);
      setMessage('Branch created.');
      toast.success('Branch created.');
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Create failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const toggle = async (b: Branch) => {
    try {
      await api.patch(`/branches/${b._id}`, { active: !b.active });
      toast.success(b.active ? `${b.name} deactivated.` : `${b.name} activated.`);
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Update failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await api.del(`/branches/${toDelete._id}`);
      setMessage('Branch deleted.');
      toast.success('Branch deleted.');
      setToDelete(null);
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Delete failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setDeleting(false);
    }
  };

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const stats = useMemo(
    () => ({
      total: branches.length,
      active: branches.filter((branch) => branch.active).length,
      inactive: branches.filter((branch) => !branch.active).length,
    }),
    [branches],
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return branches;
    return branches.filter((branch) =>
      [branch.name, branch.code, branch.area, branch.district, branch.division]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [branches, q]);

  return (
    <div className="space-y-5">
      <FadeIn>
        <PageHeader
          eyebrow="Network"
          title="Branches"
          sub="Manage the branch network, availability and service areas."
        />
      </FadeIn>

      {error && <ErrorBox message={error} />}
      {message && <p className="alert-success">{message}</p>}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Total branches', value: stats.total, tone: 'text-navy-950' },
          { label: 'Active', value: stats.active, tone: 'text-emerald-600' },
          { label: 'Inactive', value: stats.inactive, tone: 'text-amber-600' },
        ].map((card) => (
          <div key={card.label} className="card !p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {card.label}
            </p>
            <p className={`mt-1 text-2xl font-extrabold ${card.tone}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <FadeIn delay={0.05}>
        <form onSubmit={create} className="card">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Plus className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-bold text-navy-950">Add a branch</h2>
              <p className="text-xs text-slate-500">
                All fields are required. The code must be unique.
              </p>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FORM_FIELDS.map((field) => (
              <label key={field.key} className="block">
                <span className="label">{field.label}</span>
                <input
                  required
                  value={form[field.key]}
                  onChange={set(field.key)}
                  placeholder={field.placeholder}
                  className="input"
                />
              </label>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button className="btn-primary btn-sm">
              <Plus className="h-4 w-4" /> Create branch
            </button>
            <button
              type="button"
              onClick={() => setForm(EMPTY_FORM)}
              className="btn-ghost btn-sm"
            >
              Reset form
            </button>
          </div>
        </form>
      </FadeIn>

      <FadeIn delay={0.08}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search branch name, code or district…"
              className="input pl-10"
            />
          </div>
          {q && (
            <button onClick={() => setQ('')} className="btn-ghost btn-sm">
              <X className="h-3.5 w-3.5" /> Clear search
            </button>
          )}
          <span className="text-xs text-slate-500">
            Showing <span className="font-bold text-navy-950">{filtered.length}</span>{' '}
            of {branches.length}
          </span>
        </div>
      </FadeIn>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-7 w-7" />}
          title="No branches found"
          sub={q ? 'No branch matches this search.' : 'Create your first branch above.'}
          action={
            q && (
              <button onClick={() => setQ('')} className="btn-outline">
                Clear search
              </button>
            )
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((b, i) => (
            <motion.div
              key={b._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.04 }}
              className="card flex flex-col transition hover:border-slate-300 hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-bold text-navy-950">{b.name}</h2>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold text-slate-500">
                      {b.code}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold ${
                    b.active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {b.active ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="mt-4 flex-1 space-y-1.5 text-xs text-slate-500">
                <p className="flex items-start gap-1.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>
                    {b.address}, {b.area}
                    <span className="block text-slate-400">
                      {b.district} — {b.division} Division
                    </span>
                  </span>
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                <button
                  onClick={() => toggle(b)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                    b.active
                      ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  {b.active ? (
                    <PowerOff className="h-3.5 w-3.5" />
                  ) : (
                    <Power className="h-3.5 w-3.5" />
                  )}
                  {b.active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => setToDelete(b)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
        Branches referenced by existing parcels cannot be deleted — deactivate
        them instead to keep historical records intact.
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this branch?"
        description={
          toDelete
            ? `${toDelete.name} (${toDelete.code}) will be permanently removed. This is blocked if any parcel already references the branch.`
            : ''
        }
        confirmLabel="Delete branch"
        busy={deleting}
        onConfirm={() => void remove()}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}

export default function AdminBranchesPage() {
  return (
    <ProtectedRoute roles={['admin']}>
      <AdminBranchesInner />
    </ProtectedRoute>
  );
}
