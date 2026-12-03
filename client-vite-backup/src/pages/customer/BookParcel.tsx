import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, type Branch } from '../../api/client.ts';

export default function BookParcel() {
  const navigate = useNavigate();
  const [branches, setBranches] = useState<Branch[]>([]);
  const [form, setForm] = useState({
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    originBranch: '',
    destinationBranch: '',
    weight: '1',
    description: '',
    paymentType: 'prepaid' as 'prepaid' | 'cod',
    productAmount: '',
  });
  const [charge, setCharge] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<Branch[]>('/branches').then(setBranches).catch(() => setError('Could not load branches'));
  }, []);

  useEffect(() => {
    const calc = async () => {
      if (!form.originBranch || !form.destinationBranch || !form.weight) return;
      try {
        const fee = await api.get<{ deliveryCharge: number }>(
          `/parcels/fee?from=${form.originBranch}&to=${form.destinationBranch}&weight=${form.weight}`,
        );
        setCharge(fee.deliveryCharge);
      } catch {
        setCharge(null);
      }
    };
    const t = setTimeout(calc, 300);
    return () => clearTimeout(t);
  }, [form.originBranch, form.destinationBranch, form.weight]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const data = await api.post<{
        parcel: { _id: string; trackingId: string };
        payment: { _id: string; amount: number; status: string };
      }>('/parcels', {
        ...form,
        weight: Number(form.weight),
        productAmount: form.paymentType === 'cod' ? Number(form.productAmount || 0) : 0,
      });
      navigate(`/customer/parcels/${data.parcel._id}`, {
        state: { booked: true, trackingId: data.parcel.trackingId },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Booking failed');
    }
  };

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) =>
      setForm({ ...form, [key]: e.target.value });

  const totalDue =
    charge === null
      ? null
      : form.paymentType === 'cod'
        ? charge + Number(form.productAmount || 0)
        : charge;

  return (
    <div className="card mx-auto max-w-2xl !p-6">
      <h1 className="page-title">Book a parcel</h1>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            Receiver name
            <input required value={form.receiverName} onChange={set('receiverName')} className="input" />
          </label>
          <label className="block text-sm">
            Receiver phone
            <input required value={form.receiverPhone} onChange={set('receiverPhone')} className="input" />
          </label>
        </div>
        <label className="block text-sm">
          Receiver address
          <textarea required value={form.receiverAddress} onChange={set('receiverAddress')} className="input" />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            From branch
            <select required value={form.originBranch} onChange={set('originBranch')} className="input">
              <option value="">Select…</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>{b.name} ({b.code})</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            To branch
            <select required value={form.destinationBranch} onChange={set('destinationBranch')} className="input">
              <option value="">Select…</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>{b.name} ({b.code})</option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            Weight (kg)
            <input type="number" min="0.1" step="0.1" required value={form.weight} onChange={set('weight')} className="input" />
          </label>
          <label className="block text-sm">
            Description
            <input value={form.description} onChange={set('description')} className="input" />
          </label>
        </div>
        <fieldset className="text-sm">
          <legend className="font-semibold">Payment</legend>
          <label className="mr-4">
            <input
              type="radio"
              checked={form.paymentType === 'prepaid'}
              onChange={() => setForm({ ...form, paymentType: 'prepaid' })}
            />{' '}
            Prepaid (pay online)
          </label>
          <label>
            <input
              type="radio"
              checked={form.paymentType === 'cod'}
              onChange={() => setForm({ ...form, paymentType: 'cod' })}
            />{' '}
            Cash on Delivery
          </label>
        </fieldset>
        {form.paymentType === 'cod' && (
          <label className="block text-sm">
            Product amount (৳) — paid by receiver at delivery
            <input
              type="number"
              min="1"
              required
              value={form.productAmount}
              onChange={set('productAmount')}
              className="input"
            />
          </label>
        )}
        {totalDue !== null && (
          <div className="rounded bg-emerald-50 p-3 text-sm">
            Delivery charge: <strong>৳{charge}</strong>
            {form.paymentType === 'cod' && (
              <> · receiver pays at delivery: <strong>৳{totalDue}</strong> (charge + product)</>
            )}
            {form.paymentType === 'prepaid' && (
              <> · you pay online: <strong>৳{totalDue}</strong></>
            )}
          </div>
        )}
        {error && <p className="alert-error text-sm">{error}</p>}
        <button className="btn-primary w-full">
          Book parcel
        </button>
      </form>
    </div>
  );
}
