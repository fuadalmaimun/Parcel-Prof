'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Clock,
  MapPin,
  Package,
  Radar,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CountUp, FadeIn, Reveal } from '@/components/ui';

export const dynamic = 'force-dynamic';

const VALUES = [
  {
    icon: Truck,
    title: 'Speed',
    text: 'Typical nationwide delivery in 24–72 hours, tracked at every step.',
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    text: 'Secure online payment and a branch-to-branch chain of custody.',
  },
  {
    icon: Banknote,
    title: 'Flexibility',
    text: 'Prepay online or let your receiver pay cash on delivery.',
  },
  {
    icon: Radar,
    title: 'Transparency',
    text: 'Public tracking with just a tracking ID — no login needed.',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-14 sm:space-y-20 mt-20 mb-20 max-w-7xl px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <section className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-white shadow-2xl sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-70" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-accent-300">
              — About Us —
            </p>
            <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
              Smart Delivery. <span className="text-accent-500">Better Tomorrow.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              ParcelPro is the online courier platform of Bangla Express
              Courier Ltd. — nationwide delivery, live tracking, cash on
              delivery and secure online payment, all in one place.
            </p>
          </div>
        </section>
      </FadeIn>

      <section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} delay={index * 0.06}>
                <div className="card-hover h-full text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-4 font-bold text-navy-950">{value.title}</h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Reveal>
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-center font-extrabold tracking-tight text-navy-950">
            Our Impact in Numbers
          </h2>
          <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { icon: Package, value: 10, suffix: '+', label: 'Branches' },
              { icon: MapPin, value: 8, suffix: '', label: 'Divisions' },
              { icon: Banknote, value: 60, prefix: '৳', label: 'Starting Fee' },
              { icon: Clock, value: 24, suffix: '–72h', label: 'Delivery' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950">
                    <CountUp
                      value={stat.value}
                      prefix={'prefix' in stat ? (stat.prefix as string) : ''}
                      suffix={stat.suffix ?? ''}
                    />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/branches" className="btn-outline">
              <MapPin className="h-4 w-4" /> Our branches
            </Link>
            <Link href="/contact" className="btn-accent">
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />
            A demo courier platform — real booking, tracking and payment flows.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
