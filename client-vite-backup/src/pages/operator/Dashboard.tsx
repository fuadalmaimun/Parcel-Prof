import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, type Parcel } from '../../api/client.ts';
import { EmptyState, ErrorBox, PageHeader, Spinner, StatCard, StatusBadge } from '../../components/ui.tsx';

interface OpStats {
  atBranchNow: number;
  incoming: number;
  bookedHere: number;
  destinedHere: number;
  delivered: number;
  failed: number;
}

export default function OperatorDashboard() {
  const [stats, setStats] = useState<OpStats | null>(null);
  const [recent, setRecent] = useState<Parcel[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get<OpStats>('/parcels/operator/stats'),
      api.get<Parcel[]>('/parcels?view=at-branch-now'),
    ])
      .then(([s, r]) => {
        setStats(s);
        setRecent(r.slice(0, 8));
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load dashboard'));
  }, []);

  if (error) return <ErrorBox message={error} />;
  if (!stats) return <Spinner label="Loading dashboard…" />;

  const cards: { label: string; value: number; to: string; icon: string; tone: 'brand' | 'emerald' | 'amber' | 'red' | 'violet' | 'sky' }[] = [
    { label: 'At my branch now', value: stats.atBranchNow, to: '/operator/parcels?view=at-branch-now', icon: '📍', tone: 'brand' },
    { label: 'Incoming', value: stats.incoming, to: '/operator/parcels?view=incoming', icon: '🚚', tone: 'sky' },
    { label: 'Booked here', value: stats.bookedHere, to: '/operator/parcels?view=booked-here', icon: '📝', tone: 'violet' },
    { label: 'Destined here', value: stats.destinedHere, to: '/operator/parcels?view=destined-here', icon: '🎯', tone: 'amber' },
    { label: 'Delivered', value: stats.delivered, to: '/operator/parcels', icon: '✅', tone: 'emerald' },
    { label: 'Failed', value: stats.failed, to: '/operator/parcels', icon: '⚠️', tone: 'red' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Branch dashboard"
        sub="Parcels at your branch — receive, send, deliver, and retry failed ones."
        actions={
          <Link to="/operator/parcels" className="btn-primary">
            All branch parcels →
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <StatCard
            key={c.label}
            icon={c.icon}
            tone={c.tone}
            label={c.label}
            value={c.value}
            to={c.to}
          />
        ))}
      </div>

      <div className="card">
        <h2 className="section-title">Parcels at my branch now</h2>
        {recent.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              icon="📭"
              title="Nothing at your branch right now"
              sub="New parcels booked from or headed to your branch will show up here."
            />
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {recent.map((p) => (
              <li key={p._id}>
                <Link
                  to={`/operator/parcels/${p._id}`}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm transition hover:text-brand-700"
                >
                  <span className="font-mono font-bold">{p.trackingId}</span>
                  <span className="text-slate-600">
                    {p.originBranch.name} → {p.destinationBranch.name}
                  </span>
                  <StatusBadge status={p.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
