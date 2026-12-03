import { useEffect, useState } from 'react';
import { api } from '../../api/client.ts';
import { ErrorBox, PageHeader, Spinner, StatCard } from '../../components/ui.tsx';

interface AdminStats {
  users: { total: number; byRole: Record<string, number>; byStatus: Record<string, number> };
  branches: { total: number; active: number };
  parcels: { total: number; byStatus: Record<string, number> };
  payments: { total: number; byStatus: Record<string, number>; paidAmount: number };
  codCollectedTotal: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<AdminStats>('/admin/stats')
      .then(setStats)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load stats'));
  }, []);

  if (error) return <ErrorBox message={error} />;
  if (!stats) return <Spinner label="Loading dashboard…" />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin dashboard"
        sub="Everything happening across ParcelPro, at a glance."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon="👥"
          tone="brand"
          label="Total users"
          value={stats.users.total}
          sub={`customers ${stats.users.byRole.customer ?? 0} · operators ${stats.users.byRole.operator ?? 0} · admins ${stats.users.byRole.admin ?? 0}`}
          to="/admin/users"
        />
        <StatCard
          icon="🏢"
          tone="sky"
          label="Branches"
          value={stats.branches.total}
          sub={`${stats.branches.active} active`}
          to="/admin/branches"
        />
        <StatCard
          icon="📦"
          tone="violet"
          label="Total parcels"
          value={stats.parcels.total}
          sub={`delivered ${stats.parcels.byStatus.delivered ?? 0} · in transit ${stats.parcels.byStatus.in_transit ?? 0}`}
          to="/admin/parcels"
        />
        <StatCard
          icon="💳"
          tone="emerald"
          label="Payments"
          value={stats.payments.total}
          sub={`paid ৳${stats.payments.paidAmount} · pending ${stats.payments.byStatus.pending ?? 0}`}
          to="/admin/payments"
        />
        <StatCard
          icon="💵"
          tone="amber"
          label="COD cash collected"
          value={`৳${stats.codCollectedTotal}`}
          sub="collected at delivery"
          to="/admin/payments"
        />
        <StatCard
          icon="🚫"
          tone="red"
          label="Failed parcels"
          value={stats.parcels.byStatus.failed ?? 0}
          sub={`cancelled ${stats.parcels.byStatus.cancelled ?? 0}`}
          to="/admin/parcels"
        />
      </div>

      <div className="card">
        <h2 className="section-title">Parcels by status</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(stats.parcels.byStatus).map(([s, n]) => (
            <div
              key={s}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3"
            >
              <span className="text-sm font-medium capitalize text-slate-600">
                {s.replaceAll('_', ' ')}
              </span>
              <span className="text-lg font-extrabold text-slate-900">{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
