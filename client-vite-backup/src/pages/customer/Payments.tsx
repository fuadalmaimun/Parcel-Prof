import { useEffect, useState } from 'react';
import { api, type Payment } from '../../api/client.ts';

export default function MyPayments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      setPayments(await api.get<Payment[]>('/payments/my'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load payments');
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const payNow = async (p: Payment) => {
    try {
      const data = await api.post<{ gatewayUrl: string }>(`/payments/${p._id}/init`);
      window.location.href = data.gatewayUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Payment init failed');
    }
  };

  const simulate = async (p: Payment) => {
    try {
      await api.post(`/payments/${p._id}/simulate-success`);
      setMessage('Payment marked as paid (demo simulation).');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Simulation failed');
    }
  };

  const retry = async (p: Payment) => {
    try {
      await api.post(`/payments/${p._id}/retry`);
      setMessage('A new payment was created — pay it from this list.');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Retry failed');
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="page-title">My payments</h1>
      {error && <p className="alert-error">{error}</p>}
      {message && <p className="alert-success">{message}</p>}
      <div className="space-y-3">
        {payments.map((p) => (
          <div key={p._id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-sm">{p.tranId}</span>
              <span
                className={`rounded px-2 py-0.5 text-xs font-semibold ${
                  p.status === 'paid'
                    ? 'bg-emerald-100 text-emerald-700'
                    : p.status === 'pending'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-red-100 text-red-700'
                }`}
              >
                {p.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Parcel: {typeof p.parcel === 'object' ? p.parcel.trackingId : p.parcel} ·{' '}
              {p.gateway === 'cash' ? 'Cash on delivery' : 'SSLCommerz'} · ৳{p.amount}
            </p>
            <p className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleString()}</p>
            {p.gateway === 'sslcommerz' && p.status === 'pending' && (
              <div className="mt-2 flex gap-2">
                <button onClick={() => payNow(p)} className="btn-primary btn-sm">
                  Pay now
                </button>
                <button onClick={() => simulate(p)} className="btn-outline btn-sm">
                  Simulate payment (demo)
                </button>
              </div>
            )}
            {p.gateway === 'sslcommerz' && (p.status === 'failed' || p.status === 'cancelled') && (
              <button onClick={() => retry(p)} className="mt-2 btn-primary btn-sm">
                Retry payment
              </button>
            )}
          </div>
        ))}
        {payments.length === 0 && !error && (
          <p className="text-slate-500">No payments yet.</p>
        )}
      </div>
    </div>
  );
}
