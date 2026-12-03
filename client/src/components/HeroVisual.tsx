'use client';

import {
  Banknote,
  CheckCircle2,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';

/**
 * Lightweight logistics illustration built from the existing icon library —
 * no external assets, no fake API data. Purely decorative (aria-hidden).
 */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="absolute -inset-8 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -right-4 top-10 h-32 w-32 rounded-full bg-accent-500/20 blur-2xl" />

      <div className="relative rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white ring-1 ring-inset ring-white/15">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live tracking
          </span>
          <span className="font-mono text-[11px] font-semibold text-brand-200">
            PP100001
          </span>
        </div>

        <div className="mt-4 rounded-2xl bg-white p-4 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                From
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-navy-950">
                <MapPin className="h-3.5 w-3.5 text-brand-600" /> Dhaka HQ
              </p>
            </div>
            <div className="mt-4 flex flex-1 items-center gap-1 px-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
              <span className="h-px flex-1 border-t-2 border-dashed border-brand-200" />
              <MotionTruck />
              <span className="h-px flex-1 border-t-2 border-dashed border-brand-200" />
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                To
              </p>
              <p className="mt-0.5 flex items-center justify-end gap-1 text-sm font-bold text-navy-950">
                Chattogram
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-brand-700">In transit</span>
              <span className="text-slate-400">72% of route</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-brand-500 to-brand-700" />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <PackageCheck className="h-3.5 w-3.5 text-slate-400" /> 2.5 kg
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Insured
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
              <CheckCircle2 className="h-3 w-3" /> On schedule
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ['Booked', true],
            ['Picked up', true],
            ['Delivered', false],
          ].map(([label, done]) => (
            <div
              key={String(label)}
              className="rounded-xl bg-white/5 px-2.5 py-2 text-center ring-1 ring-inset ring-white/10"
            >
              <span
                className={`mx-auto mb-1 flex h-5 w-5 items-center justify-center rounded-full ${
                  done ? 'bg-emerald-400/20 text-emerald-300' : 'bg-white/10 text-slate-400'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </span>
              <span className="block text-[9px] font-semibold text-slate-300">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating accent cards */}
      <div className="absolute -left-4 bottom-14 hidden animate-float rounded-2xl border border-white/20 bg-white p-3 shadow-xl sm:block">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <PackageCheck className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-[10px] font-semibold text-slate-400">Delivered</span>
            <span className="block text-xs font-bold text-navy-950">On time</span>
          </span>
        </div>
      </div>

      <div className="absolute -right-3 top-24 hidden animate-float-slow rounded-2xl border border-white/20 bg-white p-3 shadow-xl sm:block">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
            <Banknote className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-[10px] font-semibold text-slate-400">COD secured</span>
            <span className="block text-xs font-bold text-navy-950">৳160</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function MotionTruck() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-md">
      <Truck className="h-3.5 w-3.5" />
    </span>
  );
}
