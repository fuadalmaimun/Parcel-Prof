'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Check, MapPin, XCircle } from 'lucide-react';
import { STATUS_LABELS, STATUS_ORDER, type StatusEntry } from '@/lib/api';

export default function ParcelTimeline({
  history,
  currentStatus,
}: {
  history: StatusEntry[];
  currentStatus: string;
}) {
  const done = new Set(history.map((h) => h.status));
  const failed = currentStatus === 'failed';
  const cancelled = currentStatus === 'cancelled';

  const lastCompletedIndex = STATUS_ORDER.reduce((last, status, index) => {
    return done.has(status) ? index : last;
  }, -1);
  const progress = cancelled
    ? history.some((h) => h.status === 'booked')
      ? 4
      : 0
    : currentStatus === 'delivered'
      ? 100
      : Math.round(((lastCompletedIndex + 1) / STATUS_ORDER.length) * 100);

  return (
    <div>
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Delivery journey
          </p>
          <p className="text-xs font-bold text-navy-950">
            {currentStatus === 'delivered'
              ? 'Complete'
              : `${Math.min(progress, 100)}%`}
          </p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`h-full rounded-full ${
              failed
                ? 'bg-gradient-to-r from-red-500 to-red-600'
                : cancelled
                  ? 'bg-slate-400'
                  : 'bg-gradient-to-r from-brand-500 to-brand-700'
            }`}
          />
        </div>
      </div>

      <ol className="mt-5 space-y-0">
        {STATUS_ORDER.map((status, i) => {
          const entry = history.find((h) => h.status === status);
          const isDone = done.has(status);
          const isCurrent = currentStatus === status;
          const isLast = i === STATUS_ORDER.length - 1;
          const isNextDone = i < STATUS_ORDER.length - 1 && done.has(STATUS_ORDER[i + 1]);
          return (
            <motion.li
              key={status}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="relative flex gap-3.5 pb-6 last:pb-0"
            >
              {!isLast && (
                <motion.span
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.06 + 0.1 }}
                  style={{ transformOrigin: 'top' }}
                  className={`absolute bottom-0 left-[19px] top-10 w-0.5 rounded-full ${
                    isNextDone ? 'bg-emerald-400' : 'bg-slate-200'
                  }`}
                />
              )}
              <span
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ring-4 ring-white ${
                  isDone
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                    : isCurrent
                      ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                      : 'border border-slate-200 bg-white text-slate-400'
                }`}
              >
                {isDone ? (
                  <Check className="h-4 w-4" />
                ) : isCurrent ? (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                ) : (
                  <span className="text-[11px] font-bold">{i + 1}</span>
                )}
              </span>

              <div className="min-w-0 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`text-sm font-bold ${
                      isDone
                        ? 'text-navy-950'
                        : isCurrent
                          ? 'text-brand-700'
                          : 'text-slate-400'
                    }`}
                  >
                    {STATUS_LABELS[status]}
                  </p>
                  {isCurrent && !isDone && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" />
                      Current
                    </span>
                  )}
                  {isDone && (
                    <span className="text-[10px] font-semibold text-emerald-600">
                      Completed
                    </span>
                  )}
                </div>
                {entry ? (
                  <div className="mt-0.5 space-y-0.5">
                    <p className="text-xs text-slate-500">
                      {new Date(entry.at).toLocaleString()}
                    </p>
                    {(entry.branch || entry.note) && (
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400">
                        {entry.branch && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {entry.branch.name} ({entry.branch.code})
                          </span>
                        )}
                        {entry.note && <span>— {entry.note}</span>}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="mt-0.5 text-xs text-slate-400">
                    {isCurrent ? 'Next update will appear here' : 'Pending'}
                  </p>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>

      {failed && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <span className="font-semibold">Delivery failed</span> —{' '}
            {history[history.length - 1]?.note || 'no reason given'}. The parcel
            can be retried for delivery.
          </p>
        </div>
      )}
      {cancelled && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-600">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <span className="font-semibold">This booking was cancelled.</span>{' '}
            Delivered or cancelled parcels can no longer change status.
          </p>
        </div>
      )}
    </div>
  );
}
