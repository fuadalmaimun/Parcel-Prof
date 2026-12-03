import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, STATUS_LABELS, type Parcel } from '../../api/client.ts';
import { StatusBadge } from '../../components/ui.tsx';

export default function AdminParcels() {
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (status) params.set('status', status);
      setParcels(await api.get<Parcel[]>(`/parcels?${params.toString()}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load parcels');
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, status]);

  const cancel = async (p: Parcel) => {
    if (!window.confirm(`Cancel parcel ${p.trackingId}?`)) return;
    try {
      await api.patch(`/parcels/${p._id}/cancel`, {});
      setMessage('Parcel cancelled.');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Cancel failed');
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="page-title">All parcels</h1>
      {error && <p className="alert-error">{error}</p>}
      {message && <p className="alert-success">{message}</p>}
      <div className="flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tracking ID…" className="input" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input">
          <option value="">All statuses</option>
          {Object.entries(STATUS_LABELS).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        {parcels.map((p) => (
          <div key={p._id} className="card flex flex-wrap items-center justify-between gap-2 !p-3">
            <Link to={`/admin/parcels/${p._id}`} className="hover:text-brand-700">
              <span className="font-mono font-bold">{p.trackingId}</span>
              <span className="ml-2 text-sm text-slate-600">
                {p.originBranch.name} → {p.destinationBranch.name} · {p.sender.name} · {p.paymentType === 'cod' ? 'COD' : 'Prepaid'} ৳{p.deliveryCharge}
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <StatusBadge status={p.status} />
              {p.status !== 'delivered' && p.status !== 'cancelled' && (
                <button onClick={() => cancel(p)} className="rounded bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
        {parcels.length === 0 && !error && <p className="text-slate-500">No parcels found.</p>}
      </div>
    </div>
  );
}
