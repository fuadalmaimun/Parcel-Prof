'use client';

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { AlertTriangle, Loader2, Package, X } from 'lucide-react';
import { STATUS_LABELS, type ParcelStatus } from '@/lib/api';

/** Fade/slide-in wrapper — used on every page for a consistent entrance. */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Reveals its children the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 18,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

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
  const cls =
    status === 'paid'
      ? 'badge-paid'
      : status === 'failed'
        ? 'badge-failed'
        : status === 'cancelled'
          ? 'badge-cancelled'
          : 'badge-pending';
  return <span className={`${cls} capitalize`}>{status}</span>;
}

/** Animated number used by the homepage statistics strip. */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US');

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/** Big number card used on dashboards. `icon` is a lucide icon node. */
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
  icon?: ReactNode;
  tone?: 'brand' | 'emerald' | 'amber' | 'red' | 'violet' | 'sky' | 'navy';
}) {
  const tones: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-600 ring-brand-100',
    emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    amber: 'bg-amber-50 text-amber-600 ring-amber-100',
    red: 'bg-red-50 text-red-600 ring-red-100',
    violet: 'bg-violet-50 text-violet-600 ring-violet-100',
    sky: 'bg-sky-50 text-sky-600 ring-sky-100',
    navy: 'bg-navy-50 text-navy-700 ring-navy-100',
  };
  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] font-semibold text-slate-500">{label}</p>
        {icon && (
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-105 ${tones[tone]}`}
          >
            {icon}
          </span>
        )}
      </div>
      <p className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950">
        {value}
      </p>
      {sub && <p className="mt-1 text-xs leading-relaxed text-slate-500">{sub}</p>}
    </>
  );
  const cls = 'card group block overflow-hidden relative';
  return to ? (
    <Link
      href={to}
      className={`${cls} transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover`}
    >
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
  eyebrow,
}: {
  title: string;
  sub?: string;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** Section heading used by the marketing pages. */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : ''}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
        {title}
      </h2>
      {sub && (
        <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
          {sub}
        </p>
      )}
    </div>
  );
}

/** Avatar showing the user's photo (e.g. Google profile picture) with an
 * initials fallback. `size` controls the box dimensions. */
export function UserAvatar({
  name,
  photo,
  size = 'md',
}: {
  name: string;
  photo?: string | null;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizes = {
    sm: 'h-8 w-8 text-xs rounded-full',
    md: 'h-9 w-9 text-xs rounded-full',
    lg: 'h-16 w-16 text-2xl rounded-2xl',
  } as const;
  const initials =
    name
      .split(' ')
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'PP';
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo}
        alt={name}
        referrerPolicy="no-referrer"
        className={`${sizes[size]} shrink-0 object-cover ring-2 ring-white/20`}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-brand-600 to-navy-900 font-bold text-white ${sizes[size]}`}
    >
      {initials}
    </span>
  );
}

/** Centred loading indicator. */
export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-10 text-sm font-medium text-slate-500">
      <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
      {label}
    </div>
  );
}

/** Pulsing skeleton block. */
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-slate-200/70 ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
}

/** Skeleton mimicking a content card (used while dashboards/lists load). */
export function SkeletonCard() {
  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-9 w-9 rounded-xl" />
      </div>
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  );
}

/** A few skeleton cards in a grid — dashboard/list loading state. */
export function SkeletonGrid({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

/** A skeleton that mirrors a data table's rows. */
export function SkeletonRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="card space-y-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** Friendly empty state (icon + message + optional action). */
export function EmptyState({
  icon,
  title,
  sub,
  action,
}: {
  icon?: ReactNode;
  title: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-600 ring-1 ring-inset ring-brand-100">
        {icon ?? <Package className="h-7 w-7" />}
      </span>
      <p className="mt-4 font-bold text-navy-950">{title}</p>
      {sub && <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">{sub}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Red error box. */
export function ErrorBox({ message }: { message: string }) {
  return <p className="alert-error">{message}</p>;
}

/** Accessible confirmation dialog used before destructive actions. */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) onCancel();
    };
    document.addEventListener('keydown', onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open, busy, onCancel]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-navy-950/55 backdrop-blur-sm"
            onClick={() => !busy && onCancel()}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              aria-label="Close dialog"
              className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                tone === 'danger'
                  ? 'bg-red-50 text-red-600'
                  : 'bg-brand-50 text-brand-600'
              }`}
            >
              <AlertTriangle className="h-5 w-5" />
            </span>
            <h2
              id="confirm-dialog-title"
              className="mt-4 text-lg font-bold text-navy-950"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              {description}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={onCancel}
                disabled={busy}
                className="btn-outline"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={busy}
                className={tone === 'danger' ? 'btn-danger' : 'btn-primary'}
              >
                {busy ? 'Working…' : confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
