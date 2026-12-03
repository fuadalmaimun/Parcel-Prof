import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, STATUS_LABELS, type Parcel } from '../../api/client.ts';
import { EmptyState, ErrorBox, PageHeader, Spinner, StatusBadge } from '../../components/ui.tsx';

export default function MyParcels() {
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const params = new URLSearchParams();
        if (q) params.set('q', q);
        if (status) params.set('status', status);
        const data = await api.get<Parcel[]>(`/parcels?${params.toString()}`);
        setParcels(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load parcels');
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [q, status]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="My parcels"
        sub="Everything you have booked — search by tracking ID or filter by status."
        actions={
          <Link to="/customer/book" className="btn-primary">
            + Book a parcel
          </Link>
        }
      />

      <div className="card flex flex-wrap gap-3 !p-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔍 Search tracking ID…"
          className="input flex-1"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input w-full sm:w-56"
        >
          <option value="">All statuses</option>
          {Object.entries(STATUS_LABELS).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </div>

      {error && <ErrorBox message={error} />}
      {loading ? (
        <Spinner label="Loading your parcels…" />
      ) : parcels.length === 0 ? (
        <EmptyState
          icon="📦"
          title="No parcels yet"
          sub="Book your first parcel and it will show up here with live tracking."
          action={
            <Link to="/customer/book" className="btn-primary">
              Book a parcel
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {parcels.map((p) => (
            <Link
              key={p._id}
              to={`/customer/parcels/${p._id}`}
              className="card-hover block"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-base font-bold text-slate-900">
                  {p.trackingId}
                </span>
                <StatusBadge status={p.status} />
              </div>
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-medium text-slate-800">{p.originBranch.name}</span>
                {' → '}
                <span className="font-medium text-slate-800">{p.destinationBranch.name}</span>
                {' · '}
                {p.weight} kg · {p.paymentType === 'cod' ? 'COD' : 'Prepaid'} ·{' '}
                <span className="font-semibold text-slate-800">৳{p.deliveryCharge}</span>
                {p.paymentType === 'cod' && (
                  <span className="text-slate-500">
                    {' '}
                    (+ ৳{p.productAmount} product, paid at delivery)
                  </span>
                )}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                To: {p.receiverName} · Booked{' '}
                {new Date(p.createdAt).toLocaleDateString()}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
