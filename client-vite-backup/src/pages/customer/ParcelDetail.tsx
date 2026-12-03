import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { api, type Parcel, type Payment } from '../../api/client.ts';
import ParcelTimeline from '../../components/ParcelTimeline.tsx';
import { useAuth } from '../../context/AuthContext.tsx';
import { StatusBadge } from '../../components/ui.tsx';

export default function ParcelDetail() {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const [parcel, setParcel] = useState<Parcel | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');
  const [codCollected, setCodCollected] = useState('');

  const load = async () => {
    try {
      const p = await api.get<Parcel>(`/parcels/${id}`);
      setParcel(p);
      if (user?.role === 'customer') {
        const pays = await api.get<Payment[]>('/payments/my');
        setPayment(pays.find((x) => (typeof x.parcel === 'object' ? x.parcel._id : x.parcel) === p._id) ?? null);
      } else if (user?.role === 'admin') {
        const pays = await api.get<Payment[]>('/payments');
        setPayment(pays.find((x) => (typeof x.parcel === 'object' ? x.parcel._id : x.parcel) === p._id) ?? null);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load parcel');
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const act = async (path: string, body?: unknown) => {
    setError('');
    setMessage('');
    try {
      const p = await api.post<Parcel>(path, body);
      setParcel(p);
      setMessage('Done.');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Action failed');
    }
  };

  const cancel = async () => {
    setError('');
    try {
      const p = await api.patch<Parcel>(`/parcels/${id}/cancel`, { note: note || undefined });
      setParcel(p);
      setMessage('Parcel cancelled.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Cancel failed');
    }
  };

  const payNow = async () => {
    if (!payment) return;
    try {
      const data = await api.post<{ gatewayUrl: string }>(`/payments/${payment._id}/init`);
      window.location.href = data.gatewayUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Payment init failed');
    }
  };

  const simulatePay = async () => {
    if (!payment) return;
    try {
      await api.post(`/payments/${payment._id}/simulate-success`);
      setMessage('Payment marked as paid (demo simulation).');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Simulation failed');
    }
  };

  if (!parcel) {
    return <p className="p-6 text-slate-500">{error || 'Loading…'}</p>;
  }

  const isOperator = user?.role === 'operator';
  const isCustomer = user?.role === 'customer';
  const isAdmin = user?.role === 'admin';
  const terminal = parcel.status === 'delivered' || parcel.status === 'cancelled';
  const codDue = parcel.paymentType === 'cod' ? parcel.deliveryCharge + parcel.productAmount : 0;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {(location.state as { booked?: boolean; trackingId?: string } | null)?.booked && (
        <div className="rounded bg-emerald-50 p-3 text-emerald-800">
          Parcel booked! Tracking ID:{' '}
          <strong className="font-mono">{(location.state as { trackingId: string }).trackingId}</strong>
        </div>
      )}
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-mono text-xl font-bold">{parcel.trackingId}</h1>
          <StatusBadge status={parcel.status} />
        </div>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500">Sender</dt><dd className="font-semibold">{parcel.sender.name} ({parcel.sender.phone})</dd></div>
          <div><dt className="text-slate-500">Receiver</dt><dd className="font-semibold">{parcel.receiverName} ({parcel.receiverPhone})</dd></div>
          <div><dt className="text-slate-500">Receiver address</dt><dd>{parcel.receiverAddress}</dd></div>
          <div><dt className="text-slate-500">Route</dt><dd>{parcel.originBranch.name} → {parcel.destinationBranch.name}</dd></div>
          <div><dt className="text-slate-500">Weight / description</dt><dd>{parcel.weight} kg · {parcel.description || '—'}</dd></div>
          <div><dt className="text-slate-500">Payment</dt><dd>{parcel.paymentType === 'cod' ? `COD — receiver pays ৳${codDue} (charge ৳${parcel.deliveryCharge} + product ৳${parcel.productAmount})` : `Prepaid — ৳${parcel.deliveryCharge}`}</dd></div>
          <div><dt className="text-slate-500">Booked</dt><dd>{new Date(parcel.createdAt).toLocaleString()}</dd></div>
          <div><dt className="text-slate-500">Estimated delivery</dt><dd>{parcel.estimatedDeliveryDate ? new Date(parcel.estimatedDeliveryDate).toLocaleDateString() : '—'}</dd></div>
          {parcel.codCollected > 0 && (
            <div><dt className="text-slate-500">Cash collected</dt><dd className="font-semibold">৳{parcel.codCollected}</dd></div>
          )}
        </dl>
      </div>

      {payment && (
        <div className="card">
          <h2 className="font-bold">Payment</h2>
          <p className="text-sm text-slate-600">
            {payment.gateway === 'cash' ? 'Cash on delivery' : 'SSLCommerz'} · {payment.tranId} · ৳{payment.amount} ·{' '}
            <strong>{payment.status}</strong>
          </p>
          {isCustomer && payment.gateway === 'sslcommerz' && payment.status === 'pending' && (
            <div className="mt-2 flex flex-wrap gap-2">
              <button onClick={payNow} className="btn-primary btn-sm">
                Pay online now
              </button>
              <button onClick={simulatePay} className="btn-outline btn-sm">
                Simulate payment (demo)
              </button>
            </div>
          )}
          {isCustomer && payment.gateway === 'sslcommerz' && (payment.status === 'failed' || payment.status === 'cancelled') && (
            <button
              onClick={async () => {
                try {
                  const np = await api.post<Payment>(`/payments/${payment._id}/retry`);
                  setPayment(np);
                  setMessage('A new payment was created — you can pay again.');
                } catch (e) {
                  setError(e instanceof Error ? e.message : 'Retry failed');
                }
              }}
              className="mt-2 btn-primary btn-sm"
            >
              Retry payment
            </button>
          )}
        </div>
      )}

      <div className="card">
        <h2 className="font-bold">Movement timeline</h2>
        <div className="mt-3">
          <ParcelTimeline history={parcel.statusHistory} currentStatus={parcel.status} />
        </div>
      </div>

      {(isOperator || isCustomer || isAdmin) && !terminal && (
        <div className="card">
          <h2 className="font-bold">Actions</h2>
          {error && <p className="alert-error mt-2 text-sm">{error}</p>}
          {message && <p className="alert-success mt-2 text-sm">{message}</p>}
          {isOperator && (
            <div className="mt-3 flex flex-wrap gap-2">
              {parcel.status === 'booked' && (
                <button onClick={() => act(`/parcels/${id}/receive-origin`)} className="btn-primary btn-sm">Receive at origin</button>
              )}
              {parcel.status === 'received_at_origin' && parcel.originBranch._id !== parcel.destinationBranch._id && (
                <button onClick={() => act(`/parcels/${id}/send`)} className="btn-primary btn-sm">Send (dispatch)</button>
              )}
              {parcel.status === 'in_transit' && (
                <button onClick={() => act(`/parcels/${id}/receive-destination`)} className="btn-primary btn-sm">Receive incoming</button>
              )}
              {(parcel.status === 'received_at_destination' || (parcel.status === 'received_at_origin' && parcel.originBranch._id === parcel.destinationBranch._id)) && (
                <button onClick={() => act(`/parcels/${id}/out-for-delivery`)} className="btn-primary btn-sm">Out for delivery</button>
              )}
              {parcel.status === 'out_for_delivery' && (
                <>
                  {parcel.paymentType === 'cod' && (
                    <input
                      type="number"
                      min={codDue}
                      value={codCollected}
                      onChange={(e) => setCodCollected(e.target.value)}
                      placeholder={`Cash collected (min ৳${codDue})`}
                      className="input"
                    />
                  )}
                  <button
                    onClick={() => act(`/parcels/${id}/deliver`, { codCollected: parcel.paymentType === 'cod' ? Number(codCollected) : undefined })}
                    className="btn bg-emerald-600 text-white hover:bg-emerald-700 btn-sm"
                  >
                    Mark delivered
                  </button>
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Failure reason"
                    className="input"
                  />
                  <button onClick={() => act(`/parcels/${id}/fail`, { note })} className="btn-danger btn-sm">
                    Mark failed
                  </button>
                </>
              )}
              {parcel.status === 'failed' && (
                <button onClick={() => act(`/parcels/${id}/retry`)} className="btn bg-amber-600 text-white hover:bg-amber-700 btn-sm">
                  Retry delivery
                </button>
              )}
            </div>
          )}
          {(isCustomer || isAdmin) && (
            <div className="mt-3">
              <p className="text-sm text-slate-500">
                {isCustomer
                  ? 'You can cancel only while the parcel is still booked.'
                  : 'Admins can cancel any parcel that is not delivered or already cancelled.'}
              </p>
              <button onClick={cancel} className="mt-2 btn-danger btn-sm">
                Cancel booking
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
