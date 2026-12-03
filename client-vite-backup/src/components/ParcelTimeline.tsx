import { STATUS_LABELS, STATUS_ORDER, type StatusEntry } from '../api/client.ts';

const FLOW_LABELS: Record<string, string> = STATUS_LABELS;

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

  return (
    <div>
      <ol className="space-y-0">
        {STATUS_ORDER.map((status, i) => {
          const entry = history.find((h) => h.status === status);
          const isDone = done.has(status);
          const isCurrent = currentStatus === status;
          const isLast = i === STATUS_ORDER.length - 1;
          return (
            <li key={status} className="relative flex gap-3 pb-5 last:pb-0">
              {!isLast && (
                <span
                  className={`absolute left-[11px] top-7 h-full w-0.5 ${
                    isDone ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                />
              )}
              <span
                className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ring-4 ring-white ${
                  isDone
                    ? 'bg-emerald-600'
                    : isCurrent
                      ? 'bg-brand-600'
                      : 'bg-slate-300'
                }`}
              >
                {isDone ? '✓' : '•'}
              </span>
              <div className="pt-0.5">
                <p
                  className={`text-sm font-semibold ${
                    isDone ? 'text-slate-900' : 'text-slate-400'
                  }`}
                >
                  {FLOW_LABELS[status]}
                  {isCurrent && !isDone && (
                    <span className="badge badge-in_transit ml-2">current</span>
                  )}
                </p>
                {entry && (
                  <p className="text-xs text-slate-500">
                    {new Date(entry.at).toLocaleString()}
                    {entry.branch ? ` — ${entry.branch.name} (${entry.branch.code})` : ''}
                    {entry.note ? ` — ${entry.note}` : ''}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {failed && (
        <p className="mt-4 rounded bg-red-50 p-3 text-sm font-semibold text-red-700">
          Delivery failed — {history[history.length - 1]?.note || 'no reason given'}. The
          parcel can be retried for delivery.
        </p>
      )}
      {cancelled && (
        <p className="mt-4 rounded bg-slate-100 p-3 text-sm font-semibold text-slate-600">
          This booking was cancelled.
        </p>
      )}
    </div>
  );
}
