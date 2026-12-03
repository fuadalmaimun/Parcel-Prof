import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { STATUS_LABELS, type ParcelStatus } from '../api/client.ts';

/**
 * One badge class per parcel status. Written out as full literal strings
 * on purpose: Tailwind only keeps CSS classes it can see in the source
 * files, so a dynamic `badge-${status}` template would silently lose
 * most of the colours at build time.
 */
const STATUS_BADGE_CLASS: Record<string, string> = {
  booked: 'badge-booked',
  received_at_origin: 'badge-received_at_origin',
  in_transit: 'badge-in_transit',
  received_at_destination: 'badge-received_at_destination',
  out_for_delivery: 'badge-out_for_delivery',
  delivered: 'badge-delivered',
  failed: 'badge-failed',
  cancelled: 'badge-cancelled',
};

/** Small coloured pill showing a parcel status (booked, in transit, delivered…). */
export function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_BADGE_CLASS[status] ?? 'badge-booked';
  return (
    <span className={cls}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status as ParcelStatus] ?? status}
    </span>
  );
}

/** Small coloured pill for a payment status (pending / paid / failed / cancelled). */
export function PaymentBadge({ status }: { status: string }) {
  const cls = status === 'paid' ? 'badge-paid' : status === 'failed' ? 'badge-failed' : status === 'cancelled' ? 'badge-cancelled' : 'badge-pending';
  return <span className={cls}>{status}</span>;
}

/** Big number card used on dashboards. `icon` is an emoji or short glyph. */
export function StatCard({
  label,
  value,
  sub,
  to,
  icon,
  tone = 'brand',
}: {
  label: string;
  value: ReactNode;
  sub?: string;
  to?: string;
  icon?: string;
  tone?: 'brand' | 'emerald' | 'amber' | 'red' | 'violet' | 'sky';
}) {
  const tones: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-700',
    violet: 'bg-violet-50 text-violet-700',
    sky: 'bg-sky-50 text-sky-700',
  };
  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {icon && (
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg ${tones[tone]}`}>
            {icon}
          </span>
        )}
      </div>
      <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
    </>
  );
  const cls = 'card block';
  return to ? (
    <Link to={to} className={`${cls} transition hover:-translate-y-0.5 hover:shadow-card-hover`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/** Page heading + optional sub-text + optional action buttons on the right. */
export function PageHeader({
  title,
  sub,
  actions,
}: {
  title: string;
  sub?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="page-title">{title}</h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** Centred loading indicator. */
export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-10 text-slate-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      {label}
    </div>
  );
}

/** Friendly empty state (icon + message + optional action). */
export function EmptyState({
  icon = '📦',
  title,
  sub,
  action,
}: {
  icon?: string;
  title: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center py-10 text-center">
      <span className="text-4xl">{icon}</span>
      <p className="mt-3 font-semibold text-slate-800">{title}</p>
      {sub && <p className="mt-1 max-w-sm text-sm text-slate-500">{sub}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/** Red error box. */
export function ErrorBox({ message }: { message: string }) {
  return <p className="alert-error">{message}</p>;
}
