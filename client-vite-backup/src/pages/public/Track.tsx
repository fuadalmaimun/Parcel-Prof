import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, type PublicTracking } from '../../api/client.ts';
import ParcelTimeline from '../../components/ParcelTimeline.tsx';
import { EmptyState, ErrorBox, Spinner, StatusBadge } from '../../components/ui.tsx';

export default function Track() {
  const { trackingId: paramId } = useParams();
  const [input, setInput] = useState(paramId ?? '');
  const [result, setResult] = useState<PublicTracking | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const search = async (id: string) => {
    const clean = id.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await api.get<PublicTracking>(`/parcels/track/${clean}`);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Tracking failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (paramId) {
      setInput(paramId);
      void search(paramId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramId]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="page-title">Track your parcel</h1>
        <p className="page-sub">
          Enter the tracking ID from your booking — no login needed.
        </p>
      </div>

      <form
        className="card flex flex-col gap-2 !p-4 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void search(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tracking ID, e.g. PP100001"
          className="input flex-1 font-mono uppercase"
        />
        <button className="btn-primary px-6">Track →</button>
      </form>

      {loading && <Spinner label="Searching…" />}
      {error && <ErrorBox message={error} />}

      {result && (
        <div className="card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Tracking ID
              </p>
              <h2 className="font-mono text-2xl font-extrabold tracking-tight text-slate-900">
                {result.trackingId}
              </h2>
            </div>
            <StatusBadge status={result.status} />
          </div>

          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                From
              </dt>
              <dd className="mt-1 font-semibold text-slate-800">
                {result.origin.name} — {result.origin.area}, {result.origin.district}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                To
              </dt>
              <dd className="mt-1 font-semibold text-slate-800">
                {result.destination.name} — {result.destination.area},{' '}
                {result.destination.district}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Booked on
              </dt>
              <dd className="mt-1 text-slate-800">
                {new Date(result.bookedAt).toLocaleDateString()}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Estimated delivery
              </dt>
              <dd className="mt-1 text-slate-800">
                {result.estimatedDeliveryDate
                  ? new Date(result.estimatedDeliveryDate).toLocaleDateString()
                  : '—'}
              </dd>
            </div>
            <div className="rounded-lg bg-brand-50 p-3 sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                Currently at
              </dt>
              <dd className="mt-1 font-bold text-brand-800">
                📍 {result.currentBranch.name} ({result.currentBranch.code})
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="section-title mb-3">Journey</h3>
            <ParcelTimeline history={result.history} currentStatus={result.status} />
          </div>
        </div>
      )}

      {!result && !loading && !error && (
        <EmptyState
          icon="🔍"
          title="Nothing tracked yet"
          sub="Try a demo tracking ID like PP100001 — or book a parcel to get your own."
        />
      )}
    </div>
  );
}
