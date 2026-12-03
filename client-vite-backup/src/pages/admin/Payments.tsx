import { useEffect, useState } from 'react';
import { api, type Payment } from '../../api/client.ts';
import { PaymentBadge } from '../../components/ui.tsx';

export default function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<Payment[]>(`/payments${status ? `?status=${status}` : ''}`)
      .then(setPayments)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load payments'));
  }, [status]);

  return (
    <div className="space-y-4">
      <h1 className="page-title">All payments</h1>
      {error && <p className="alert-error">{error}</p>}
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="input">
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
        <option value="failed">Failed</option>
        <option value="cancelled">Cancelled</option>
      </select>
      <div className="space-y-2">
        {payments.map((p) => (
          <div key={p._id} className="card !p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-sm">{p.tranId}</span>
              <PaymentBadge status={p.status} />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Parcel: {typeof p.parcel === 'object' ? p.parcel.trackingId : p.parcel} ·{' '}
              {typeof p.user === 'object' ? `${p.user.name} (${p.user.email})` : p.user} ·{' '}
              {p.gateway === 'cash' ? 'Cash on delivery' : 'SSLCommerz'} · ৳{p.amount}
            </p>
            <p className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleString()}</p>
          </div>
        ))}
        {payments.length === 0 && !error && <p className="text-slate-500">No payments found.</p>}
      </div>
    </div>
  );
}
