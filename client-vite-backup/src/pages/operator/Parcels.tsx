import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, type Parcel } from '../../api/client.ts';
import { StatusBadge } from '../../components/ui.tsx';

const VIEWS = [
  { key: 'at-branch-now', label: 'At my branch now' },
  { key: 'incoming', label: 'Incoming' },
  { key: 'booked-here', label: 'Booked here' },
  { key: 'destined-here', label: 'Destined here' },
];

export default function OperatorParcels() {
  const [params, setParams] = useSearchParams();
  const view = params.get('view') || 'at-branch-now';
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<Parcel[]>(`/parcels?view=${view}`)
      .then(setParcels)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load parcels'));
  }, [view]);

  return (
    <div className="space-y-4">
      <h1 className="page-title">Branch parcels</h1>
      <div className="flex flex-wrap gap-2">
        {VIEWS.map((v) => (
          <button
            key={v.key}
            onClick={() => setParams({ view: v.key })}
            className={view === v.key ? 'btn-primary btn-sm' : 'btn-outline btn-sm'}
          >
            {v.label}
          </button>
        ))}
      </div>
      {error && <p className="alert-error">{error}</p>}
      <div className="space-y-3">
        {parcels.map((p) => (
          <Link
            key={p._id}
            to={`/operator/parcels/${p._id}`}
            className="card-hover block"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-bold">{p.trackingId}</span>
              <StatusBadge status={p.status} />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {p.originBranch.name} → {p.destinationBranch.name} · {p.weight} kg ·{' '}
              {p.paymentType === 'cod' ? `COD ৳${p.deliveryCharge + p.productAmount}` : `Prepaid ৳${p.deliveryCharge}`}
            </p>
            <p className="text-xs text-slate-400">
              To: {p.receiverName} · {new Date(p.createdAt).toLocaleDateString()}
            </p>
          </Link>
        ))}
        {parcels.length === 0 && !error && (
          <p className="text-slate-500">No parcels in this view.</p>
        )}
      </div>
    </div>
  );
}
