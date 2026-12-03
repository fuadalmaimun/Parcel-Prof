import Link from 'next/link';
import { ArrowLeft, Home, PackageSearch, Radar } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-card sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy-900 via-brand-600 to-accent-500" />
      <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-50" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent-50" />

      <div className="relative mx-auto max-w-md">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-brand-700 text-white shadow-lg shadow-brand-900/20">
          <PackageSearch className="h-7 w-7" />
        </span>
        <p className="mt-6 font-mono text-sm font-bold uppercase tracking-[0.3em] text-brand-600">
          404 · Not found
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
          This parcel took a wrong turn
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          The page you are looking for does not exist or has moved. Let us get
          you back on route.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back home
          </Link>
          <Link href="/track" className="btn-outline">
            <Radar className="h-4 w-4" /> Track a parcel
          </Link>
        </div>

        <p className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
          <ArrowLeft className="h-3.5 w-3.5" /> Or use the menu to continue
          browsing.
        </p>
      </div>
    </div>
  );
}
