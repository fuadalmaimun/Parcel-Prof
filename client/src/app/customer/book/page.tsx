'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  Package,
  PackagePlus,
  Scale,
  ShieldCheck,
  Truck,
  UserRound,
  Wallet,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, type Branch } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import { FadeIn } from '@/components/ui';

export const dynamic = 'force-dynamic';

function BookParcelInner() {
  const router = useRouter();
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
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api
      .get<Branch[]>('/branches')
      .then(setBranches)
      .catch(() => setError('Could not load branches'));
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
    setSubmitting(true);
    try {
      const data = await api.post<{
        parcel: { _id: string; trackingId: string };
        payment: { _id: string; amount: number; status: string };
      }>('/parcels', {
        ...form,
        weight: Number(form.weight),
        productAmount:
          form.paymentType === 'cod' ? Number(form.productAmount || 0) : 0,
      });
      toast.success(`Parcel booked! Tracking ID: ${data.parcel.trackingId}`);
      router.push(
        `/customer/parcels/${data.parcel._id}?booked=1&trackingId=${data.parcel.trackingId}`,
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Booking failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm({ ...form, [key]: e.target.value });

  const totalDue =
    charge === null
      ? null
      : form.paymentType === 'cod'
        ? charge + Number(form.productAmount || 0)
        : charge;

  const origin = branches.find((branch) => branch._id === form.originBranch);
  const destination = branches.find(
    (branch) => branch._id === form.destinationBranch,
  );

  return (
    <FadeIn>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">
              <PackagePlus className="h-3.5 w-3.5" /> New booking
            </p>
            <h1 className="page-title mt-2">Book a parcel</h1>
            <p className="page-sub">
              Enter the receiver details, choose a route and pay online or
              select cash on delivery.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Secure booking
          </span>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <form onSubmit={submit} className="space-y-4">
            {/* Receiver */}
            <section className="card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <UserRound className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-bold text-navy-950">Receiver details</h2>
                  <p className="text-xs text-slate-500">
                    Who should the parcel be delivered to?
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="label">Receiver name</span>
                  <input
                    required
                    value={form.receiverName}
                    onChange={set('receiverName')}
                    className="input"
                    placeholder="Full name"
                  />
                </label>
                <label className="block">
                  <span className="label">Receiver phone</span>
                  <input
                    required
                    value={form.receiverPhone}
                    onChange={set('receiverPhone')}
                    className="input"
                    placeholder="01XXXXXXXXX"
                  />
                </label>
              </div>
              <label className="mt-3 block">
                <span className="label">Receiver address</span>
                <textarea
                  required
                  value={form.receiverAddress}
                  onChange={set('receiverAddress')}
                  className="input min-h-[84px] resize-y"
                  placeholder="House, road, area, district"
                />
              </label>
            </section>

            {/* Route & parcel */}
            <section className="card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Truck className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-bold text-navy-950">Route &amp; parcel</h2>
                  <p className="text-xs text-slate-500">
                    Delivery charge is calculated from the route and weight.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="label flex items-center gap-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-bold text-white">
                      A
                    </span>
                    From branch
                  </span>
                  <select
                    required
                    value={form.originBranch}
                    onChange={set('originBranch')}
                    className="input"
                  >
                    <option value="">Select origin…</option>
                    {branches.map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.name} ({b.code})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="label flex items-center gap-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent-500 text-[9px] font-bold text-white">
                      B
                    </span>
                    To branch
                  </span>
                  <select
                    required
                    value={form.destinationBranch}
                    onChange={set('destinationBranch')}
                    className="input"
                  >
                    <option value="">Select destination…</option>
                    {branches.map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.name} ({b.code})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="label flex items-center gap-1.5">
                    <Scale className="h-3.5 w-3.5 text-slate-400" /> Weight (kg)
                  </span>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    required
                    value={form.weight}
                    onChange={set('weight')}
                    className="input"
                  />
                </label>
                <label className="block">
                  <span className="label flex items-center gap-1.5">
                    <Package className="h-3.5 w-3.5 text-slate-400" /> Description
                  </span>
                  <input
                    value={form.description}
                    onChange={set('description')}
                    className="input"
                    placeholder="What are you sending?"
                  />
                </label>
              </div>
            </section>

            {/* Payment */}
            <section className="card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CreditCard className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-bold text-navy-950">Payment method</h2>
                  <p className="text-xs text-slate-500">
                    Prepay securely online or let the receiver pay at the door.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label
                  className={`relative cursor-pointer rounded-xl border p-4 transition ${
                    form.paymentType === 'prepaid'
                      ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/15'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentType"
                    className="sr-only"
                    checked={form.paymentType === 'prepaid'}
                    onChange={() => setForm({ ...form, paymentType: 'prepaid' })}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 shadow-soft">
                      <Wallet className="h-4 w-4" />
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        form.paymentType === 'prepaid'
                          ? 'border-brand-600 bg-brand-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {form.paymentType === 'prepaid' && (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-navy-950">
                    Prepaid online
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Pay the delivery charge now through SSLCommerz.
                  </p>
                </label>

                <label
                  className={`relative cursor-pointer rounded-xl border p-4 transition ${
                    form.paymentType === 'cod'
                      ? 'border-accent-500 bg-accent-50/60 ring-2 ring-accent-500/15'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentType"
                    className="sr-only"
                    checked={form.paymentType === 'cod'}
                    onChange={() => setForm({ ...form, paymentType: 'cod' })}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-accent-600 shadow-soft">
                      <Banknote className="h-4 w-4" />
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        form.paymentType === 'cod'
                          ? 'border-accent-500 bg-accent-500 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {form.paymentType === 'cod' && (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-navy-950">
                    Cash on delivery
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Receiver pays delivery charge plus product amount.
                  </p>
                </label>
              </div>

              {form.paymentType === 'cod' && (
                <label className="mt-3 block">
                  <span className="label">
                    Product amount (৳) — paid by receiver at delivery
                  </span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.productAmount}
                    onChange={set('productAmount')}
                    className="input"
                    placeholder="e.g. 1200"
                  />
                </label>
              )}
            </section>

            {error && <p className="alert-error text-sm">{error}</p>}

            <button
              className="btn-primary btn-lg w-full"
              disabled={submitting || !charge}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Booking parcel…
                </>
              ) : (
                <>
                  Book parcel <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
            <p className="text-center text-[11px] text-slate-400">
              By booking you confirm the route, weight and receiver details are
              correct.
            </p>
          </form>

          {/* Summary */}
          <aside className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card">
              <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-5 text-white">
                <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
                <div className="relative">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">
                    Booking summary
                  </p>
                  <p className="mt-1 text-lg font-extrabold">Your delivery</p>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 ring-1 ring-inset ring-white/10">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-brand-200">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          From
                        </p>
                        <p className="truncate text-xs font-semibold">
                          {origin ? `${origin.name} (${origin.code})` : 'Select origin'}
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <ArrowRight className="h-4 w-4 rotate-90 text-slate-500" />
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 ring-1 ring-inset ring-white/10">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-500/20 text-accent-200">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          To
                        </p>
                        <p className="truncate text-xs font-semibold">
                          {destination
                            ? `${destination.name} (${destination.code})`
                            : 'Select destination'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Weight</dt>
                    <dd className="font-semibold text-navy-950">
                      {form.weight || '—'} kg
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Payment method</dt>
                    <dd className="font-semibold text-navy-950">
                      {form.paymentType === 'cod' ? 'Cash on delivery' : 'Prepaid'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Delivery charge</dt>
                    <dd className="font-semibold text-navy-950">
                      {charge === null ? '—' : `৳${charge}`}
                    </dd>
                  </div>
                  {form.paymentType === 'cod' && (
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500">Product amount</dt>
                      <dd className="font-semibold text-navy-950">
                        ৳{Number(form.productAmount || 0)}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <dt className="font-semibold text-navy-950">
                      {form.paymentType === 'cod'
                        ? 'Receiver pays'
                        : 'You pay online'}
                    </dt>
                    <dd className="text-2xl font-extrabold tracking-tight text-brand-700">
                      {totalDue === null ? '—' : `৳${totalDue}`}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
                  <p className="font-semibold text-slate-700">Fee rules</p>
                  <p className="mt-1">
                    Dhaka → Dhaka ৳60 · any other route ৳120 · +৳20 per extra kg
                    (partial kg rounds up).
                  </p>
                </div>

                {form.paymentType === 'cod' && (
                  <p className="mt-3 flex items-start gap-1.5 rounded-xl border border-accent-100 bg-accent-50 p-2.5 text-[11px] leading-relaxed text-accent-800">
                    <Banknote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    The receiver must pay the full amount in cash at delivery.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </FadeIn>
  );
}

export default function BookParcelPage() {
  return (
    <ProtectedRoute roles={['customer']}>
      <BookParcelInner />
    </ProtectedRoute>
  );
}
