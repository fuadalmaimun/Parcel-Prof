'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Banknote,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  MapPin,
  PackageCheck,
  Phone,
  RotateCcw,
  Scale,
  Send,
  Truck,
  UserRound,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, type Parcel, type Payment } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import ParcelTimeline from '@/components/ParcelTimeline';
import {
  ConfirmDialog,
  ErrorBox,
  PaymentBadge,
  Skeleton,
  StatusBadge,
} from '@/components/ui';

/**
 * Full parcel detail — shared by the customer, operator and admin detail
 * pages. Shows the timeline, the payment card (customer), and the
 * role-appropriate action buttons. API calls match the old Vite client.
 */
export default function ParcelDetail({
  id,
  booked = false,
  trackingId,
}: {
  id: string;
  booked?: boolean;
  trackingId?: string;
}) {
  const { user } = useAuth();
  const [parcel, setParcel] = useState<Parcel | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');
  const [codCollected, setCodCollected] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(async () => {
    try {
      const p = await api.get<Parcel>(`/parcels/${id}`);
      setParcel(p);
      if (user?.role === 'customer') {
        const pays = await api.get<Payment[]>('/payments/my');
        setPayment(
          pays.find(
            (x) => (typeof x.parcel === 'object' ? x.parcel._id : x.parcel) === p._id,
          ) ?? null,
        );
      } else if (user?.role === 'admin') {
        const pays = await api.get<Payment[]>('/payments');
        setPayment(
          pays.find(
            (x) => (typeof x.parcel === 'object' ? x.parcel._id : x.parcel) === p._id,
          ) ?? null,
        );
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load parcel');
    }
  }, [id, user?.role]);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (path: string, body?: unknown) => {
    setError('');
    setMessage('');
    try {
      const p = await api.post<Parcel>(path, body);
      setParcel(p);
      setMessage('Done.');
      toast.success('Done.');
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Action failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const cancel = async () => {
    setError('');
    setCancelling(true);
    try {
      const p = await api.patch<Parcel>(`/parcels/${id}/cancel`, {
        note: note || undefined,
      });
      setParcel(p);
      setMessage('Parcel cancelled.');
      toast.success('Parcel cancelled.');
      setConfirmCancel(false);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Cancel failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setCancelling(false);
    }
  };

  const payNow = async () => {
    if (!payment) return;
    try {
      const data = await api.post<{ gatewayUrl: string }>(
        `/payments/${payment._id}/init`,
      );
      window.location.href = data.gatewayUrl;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Payment init failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const simulatePay = async () => {
    if (!payment) return;
    try {
      await api.post(`/payments/${payment._id}/simulate-success`);
      setMessage('Payment marked as paid (demo simulation).');
      toast.success('Payment marked as paid (demo simulation).');
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Simulation failed';
      setError(msg);
      toast.error(msg);
    }
  };

  if (!parcel) {
    if (error) return <ErrorBox message={error} />;
    return (
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-3 h-8 w-48" />
          <Skeleton className="mt-6 h-20 w-full" />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="card space-y-3 lg:col-span-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
          <div className="card space-y-3">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  const isOperator = user?.role === 'operator';
  const isCustomer = user?.role === 'customer';
  const isAdmin = user?.role === 'admin';
  const terminal =
    parcel.status === 'delivered' || parcel.status === 'cancelled';
  const codDue =
    parcel.paymentType === 'cod'
      ? parcel.deliveryCharge + parcel.productAmount
      : 0;

  // Operators may only move a parcel when their own branch is the side the
  // backend rule expects. Keep the UI in step with those rules instead of
  // showing buttons that the API will reject.
  const branchRef = user?.branch;
  const operatorBranchId =
    typeof branchRef === 'string' ? branchRef : branchRef?._id ?? null;
  const sameBranch = parcel.originBranch._id === parcel.destinationBranch._id;
  const atOrigin = !!operatorBranchId && parcel.originBranch._id === operatorBranchId;
  const atDestination =
    !!operatorBranchId && parcel.destinationBranch._id === operatorBranchId;
  const canReceiveOrigin = parcel.status === 'booked' && atOrigin;
  const canDispatch =
    parcel.status === 'received_at_origin' && atOrigin && !sameBranch;
  const canReceiveIncoming = parcel.status === 'in_transit' && atDestination;
  const canStartDelivery =
    (parcel.status === 'received_at_destination' && atDestination) ||
    (parcel.status === 'received_at_origin' && sameBranch && atOrigin);
  const canCompleteDelivery = parcel.status === 'out_for_delivery' && atDestination;
  const canRetry = parcel.status === 'failed' && atDestination;
  const operatorHasAction =
    canReceiveOrigin ||
    canDispatch ||
    canReceiveIncoming ||
    canStartDelivery ||
    canCompleteDelivery ||
    canRetry;

  const copyTracking = async () => {
    try {
      await navigator.clipboard.writeText(parcel.trackingId);
      setCopied(true);
      toast.success('Tracking ID copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy the tracking ID.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-5xl space-y-4"
    >
      {booked && (
        <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <span>
            Parcel booked successfully! Tracking ID:{' '}
            <strong className="font-mono">{trackingId ?? parcel.trackingId}</strong>
          </span>
        </div>
      )}

      {/* Shipment header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-5 text-white shadow-xl sm:p-6">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/25 blur-2xl" />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">
                Parcel tracking ID
              </p>
              <h1 className="mt-1 font-mono text-2xl font-extrabold tracking-tight sm:text-3xl">
                {parcel.trackingId}
              </h1>
              <p className="mt-1 text-xs text-slate-400">
                Booked {new Date(parcel.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void copyTracking()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? 'Copied' : 'Copy ID'}
              </button>
              <Link
                href={`/track/${parcel.trackingId}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Public tracking
              </Link>
              <StatusBadge status={parcel.status} />
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Origin
                </p>
                <p className="mt-1 truncate text-sm font-bold">
                  {parcel.originBranch.name}
                </p>
                <p className="truncate text-xs text-slate-400">
                  {parcel.originBranch.area}, {parcel.originBranch.district}
                </p>
              </div>
              <div className="mt-5 flex flex-1 items-center px-1">
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-300 ring-4 ring-brand-400/20" />
                <span className="h-px flex-1 border-t-2 border-dashed border-white/20" />
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-inset ring-white/20">
                  <Truck className="h-4 w-4 text-brand-200" />
                </span>
                <span className="h-px flex-1 border-t-2 border-dashed border-white/20" />
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent-400 ring-4 ring-accent-400/20" />
              </div>
              <div className="min-w-0 text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Destination
                </p>
                <p className="mt-1 truncate text-sm font-bold">
                  {parcel.destinationBranch.name}
                </p>
                <p className="truncate text-xs text-slate-400">
                  {parcel.destinationBranch.area},{' '}
                  {parcel.destinationBranch.district}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: 'Weight', value: `${parcel.weight} kg` },
              {
                label: 'Payment',
                value: parcel.paymentType === 'cod' ? 'Cash on delivery' : 'Prepaid',
              },
              {
                label: 'Delivery charge',
                value: `৳${parcel.deliveryCharge}`,
              },
              {
                label: 'Est. delivery',
                value: parcel.estimatedDeliveryDate
                  ? new Date(parcel.estimatedDeliveryDate).toLocaleDateString()
                  : '—',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-white sm:text-sm">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {/* People */}
          <div className="card">
            <h2 className="section-title flex items-center gap-2">
              <UserRound className="h-4 w-4 text-brand-600" /> Sender &amp; receiver
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Sender
                </p>
                <p className="mt-1.5 font-bold text-navy-950">
                  {parcel.sender.name}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Phone className="h-3 w-3" /> {parcel.sender.phone}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {parcel.sender.email}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Receiver
                </p>
                <p className="mt-1.5 font-bold text-navy-950">
                  {parcel.receiverName}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Phone className="h-3 w-3" /> {parcel.receiverPhone}
                </p>
                <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500">
                  <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                  {parcel.receiverAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="section-title flex items-center gap-2">
                <Truck className="h-4 w-4 text-brand-600" /> Movement timeline
              </h2>
              <StatusBadge status={parcel.status} />
            </div>
            <div className="mt-4">
              <ParcelTimeline
                history={parcel.statusHistory}
                currentStatus={parcel.status}
              />
            </div>
          </div>

          {/* Actions */}
          {(isOperator || isAdmin || (isCustomer && parcel.status === 'booked')) &&
            !terminal && (
            <div className="card">
              <h2 className="section-title">Parcel actions</h2>
              <p className="mt-1 text-xs text-slate-500">
                {isOperator
                  ? 'Move this parcel through your branch workflow. Actions follow the live parcel status.'
                  : isCustomer
                    ? 'You can cancel only while the parcel is still booked.'
                    : 'Admins can cancel any parcel that is not delivered or already cancelled.'}
              </p>
              {error && <p className="alert-error mt-3 text-sm">{error}</p>}
              {message && <p className="alert-success mt-3 text-sm">{message}</p>}

              {isOperator && operatorHasAction && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {canReceiveOrigin && (
                    <button
                      onClick={() => act(`/parcels/${id}/receive-origin`)}
                      className="btn-primary btn-sm"
                    >
                      <PackageCheck className="h-4 w-4" /> Receive at origin
                    </button>
                  )}
                  {canDispatch && (
                    <button
                      onClick={() => act(`/parcels/${id}/send`)}
                      className="btn-primary btn-sm"
                    >
                      <Send className="h-4 w-4" /> Send (dispatch)
                    </button>
                  )}
                  {canReceiveIncoming && (
                    <button
                      onClick={() => act(`/parcels/${id}/receive-destination`)}
                      className="btn-primary btn-sm"
                    >
                      <PackageCheck className="h-4 w-4" /> Receive incoming
                    </button>
                  )}
                  {canStartDelivery && (
                    <button
                      onClick={() => act(`/parcels/${id}/out-for-delivery`)}
                      className="btn-primary btn-sm"
                    >
                      <Truck className="h-4 w-4" /> Out for delivery
                    </button>
                  )}
                  {canCompleteDelivery && (
                    <>
                      <div className="flex w-full flex-wrap items-end gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                        {parcel.paymentType === 'cod' && (
                          <label className="min-w-[180px] flex-1">
                            <span className="label">
                              Cash collected (min ৳{codDue})
                            </span>
                            <input
                              type="number"
                              min={codDue}
                              value={codCollected}
                              onChange={(e) => setCodCollected(e.target.value)}
                              placeholder={`৳${codDue}`}
                              className="input"
                            />
                          </label>
                        )}
                        <button
                          onClick={() =>
                            act(`/parcels/${id}/deliver`, {
                              codCollected:
                                parcel.paymentType === 'cod'
                                  ? Number(codCollected)
                                  : undefined,
                            })
                          }
                          className="btn btn-sm bg-emerald-600 text-white shadow-sm hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-4 w-4" /> Mark delivered
                        </button>
                      </div>
                      <div className="flex w-full flex-wrap items-end gap-2 rounded-xl border border-red-100 bg-red-50/50 p-3">
                        <label className="min-w-[180px] flex-1">
                          <span className="label">Failure reason</span>
                          <input
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Why could the parcel not be delivered?"
                            className="input"
                          />
                        </label>
                        <button
                          onClick={() => act(`/parcels/${id}/fail`, { note })}
                          className="btn-danger btn-sm"
                        >
                          <AlertTriangle className="h-4 w-4" /> Mark failed
                        </button>
                      </div>
                    </>
                  )}
                  {canRetry && (
                    <button
                      onClick={() => act(`/parcels/${id}/retry`)}
                      className="btn btn-sm bg-amber-500 text-white shadow-sm hover:bg-amber-600"
                    >
                      <RotateCcw className="h-4 w-4" /> Retry delivery
                    </button>
                  )}
                </div>
              )}

              {isOperator && !operatorHasAction && (
                <p className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
                  No status action is available to your branch at this stage.
                  {parcel.status === 'in_transit' ||
                  parcel.status === 'received_at_origin'
                    ? ' The destination branch will take over the next step.'
                    : ''}
                </p>
              )}

              {(isAdmin || (isCustomer && parcel.status === 'booked')) && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional cancellation note"
                    className="input max-w-xs"
                  />
                  <button
                    onClick={() => setConfirmCancel(true)}
                    className="btn-danger btn-sm"
                  >
                    <XCircle className="h-4 w-4" /> Cancel booking
                  </button>
                </div>
              )}
            </div>
          )}

          {terminal && (isCustomer || isAdmin || isOperator) && (
            <div className="card flex items-center gap-3 border-slate-200 bg-slate-50/70">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-soft">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <p className="text-sm text-slate-600">
                This parcel is <strong>{parcel.status}</strong> — no further
                status changes are possible.
              </p>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {payment && (
            <div className="card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="section-title flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-brand-600" /> Payment
                </h2>
                <PaymentBadge status={payment.status} />
              </div>
              <div className="mt-4 rounded-xl bg-slate-50 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {payment.gateway === 'cash' ? 'Cash on delivery' : 'SSLCommerz'}
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-navy-950">
                  ৳{payment.amount}
                </p>
                <p className="mt-1 break-all font-mono text-[11px] text-slate-500">
                  {payment.tranId}
                </p>
              </div>
              {isCustomer &&
                payment.gateway === 'sslcommerz' &&
                payment.status === 'pending' && (
                  <div className="mt-3 space-y-2">
                    <button onClick={payNow} className="btn-primary w-full btn-sm">
                      <CreditCard className="h-4 w-4" /> Pay online now
                    </button>
                    <button onClick={simulatePay} className="btn-outline w-full btn-sm">
                      Simulate payment (demo)
                    </button>
                  </div>
                )}
              {isCustomer &&
                payment.gateway === 'sslcommerz' &&
                (payment.status === 'failed' ||
                  payment.status === 'cancelled') && (
                  <button
                    onClick={async () => {
                      try {
                        const np = await api.post<Payment>(
                          `/payments/${payment._id}/retry`,
                        );
                        setPayment(np);
                        setMessage('A new payment was created — you can pay again.');
                        toast.success(
                          'A new payment was created — you can pay again.',
                        );
                      } catch (e) {
                        const msg =
                          e instanceof Error ? e.message : 'Retry failed';
                        setError(msg);
                        toast.error(msg);
                      }
                    }}
                    className="btn-primary btn-sm mt-3 w-full"
                  >
                    Retry payment
                  </button>
                )}
              {!isCustomer && (
                <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                  Payment records are managed by the customer and gateway.
                </p>
              )}
            </div>
          )}

          <div className="card">
            <h2 className="section-title flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand-600" /> Parcel information
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <Scale className="h-3.5 w-3.5" /> Weight
                </dt>
                <dd className="font-semibold text-navy-950">{parcel.weight} kg</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <FileText className="h-3.5 w-3.5" /> Description
                </dt>
                <dd className="max-w-[60%] text-right font-medium text-navy-950">
                  {parcel.description || '—'}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <CalendarDays className="h-3.5 w-3.5" /> Booked
                </dt>
                <dd className="text-right font-medium text-navy-950">
                  {new Date(parcel.createdAt).toLocaleDateString()}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <Truck className="h-3.5 w-3.5" /> Est. delivery
                </dt>
                <dd className="text-right font-medium text-navy-950">
                  {parcel.estimatedDeliveryDate
                    ? new Date(parcel.estimatedDeliveryDate).toLocaleDateString()
                    : '—'}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3 border-t border-slate-100 pt-3">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <Banknote className="h-3.5 w-3.5" /> Payment type
                </dt>
                <dd className="font-semibold capitalize text-navy-950">
                  {parcel.paymentType === 'cod' ? 'Cash on delivery' : 'Prepaid'}
                </dd>
              </div>
              {parcel.paymentType === 'cod' && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500">COD due</dt>
                  <dd className="font-bold text-navy-950">৳{codDue}</dd>
                </div>
              )}
              {parcel.codCollected > 0 && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500">Cash collected</dt>
                  <dd className="font-bold text-emerald-700">
                    ৳{parcel.codCollected}
                  </dd>
                </div>
              )}
            </dl>
            {parcel.paymentType === 'cod' && !terminal && (
              <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-accent-50 p-2.5 text-[11px] leading-relaxed text-accent-800">
                <Banknote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                ৳{codDue} is due from the receiver at the door (delivery charge
                + product amount).
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-4">
            <p className="text-xs font-bold text-navy-950">Need help?</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Share your tracking ID with support and we will trace the parcel
              with you.
            </p>
            <p className="mt-2 text-[11px] font-semibold text-brand-700">
              support@parcelpro.test
            </p>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmCancel}
        title="Cancel this parcel?"
        description={`Parcel ${parcel.trackingId} will be cancelled. This action cannot be undone and delivered parcels can never change status.`}
        confirmLabel="Confirm cancellation"
        busy={cancelling}
        onConfirm={() => void cancel()}
        onCancel={() => setConfirmCancel(false)}
      />
    </motion.div>
  );
}
