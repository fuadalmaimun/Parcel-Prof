import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  MapPin,
  Package,
  Radar,
  ShieldCheck,
  Truck,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Truck,
    title: 'Nationwide delivery',
    text: '10 branches across all 8 divisions of Bangladesh.',
  },
  {
    icon: Radar,
    title: 'Live parcel tracking',
    text: 'Follow every movement from booking to the doorstep.',
  },
  {
    icon: ShieldCheck,
    title: 'COD & secure payment',
    text: 'Pay online through SSLCommerz or choose cash on delivery.',
  },
];

export default function AuthShell({
  badge,
  title,
  subtitle,
  children,
}: {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card lg:grid lg:grid-cols-[1fr_1.05fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-8 text-white lg:flex lg:p-10">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-70" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-accent-500/15 blur-3xl" />

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/15">
              <Package className="h-5 w-5 text-white" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy-950 bg-accent-500" />
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-tight">
                Parcel<span className="text-brand-300">Pro</span>
              </span>
              <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                Bangla Express Courier Ltd.
              </span>
            </span>
          </Link>

          <h2 className="mt-10 text-balance text-3xl font-extrabold leading-tight tracking-tight">
            Delivering beyond boundaries.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
            One account for booking, tracking and managing courier deliveries
            across Bangladesh.
          </p>

          <ul className="mt-8 space-y-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Icon className="h-4 w-4 text-brand-200" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {feature.title}
                    </span>
                    <span className="block text-xs leading-relaxed text-slate-400">
                      {feature.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mt-10 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">
                Trusted across 8 divisions
              </p>
              <p className="flex items-center gap-1 text-[10px] text-slate-400">
                <MapPin className="h-3 w-3" /> Dhaka · Chattogram · Sylhet · Rajshahi ·
                Khulna · Barishal · Rangpur · Mymensingh
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="p-6 sm:p-8 lg:p-10">
        <div className="mb-6 flex items-center gap-2.5 lg:hidden">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-brand-700 text-white">
            <Package className="h-4 w-4" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-navy-950">
            Parcel<span className="text-brand-600">Pro</span>
          </span>
        </div>

        <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">
          {badge}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950">
          {title}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          {subtitle}
        </p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
