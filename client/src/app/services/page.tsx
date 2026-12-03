'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Radar,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CountUp, FadeIn, Reveal } from '@/components/ui';

export const dynamic = 'force-dynamic';

const SERVICES = [
  {
    id: 'express',
    icon: Truck,
    eyebrow: 'Nationwide delivery',
    title: 'Express Delivery',
    text: 'Fast & reliable delivery across Bangladesh — from Dhaka HQ to every division, door to door.',
    features: [
      '10 branches covering all 8 divisions',
      'Typical delivery in 24–72 hours',
      'Transparent weight-based pricing',
      'Live status updates at every step',
    ],
    cta: { label: 'Book a delivery', href: '/customer/book' },
    tone: 'bg-brand-600',
  },
  {
    id: 'secure',
    icon: ShieldCheck,
    eyebrow: 'Protected parcels',
    title: 'Safe & Secure',
    text: 'Your parcels are in safe hands — careful handling plus secure online payment on every booking.',
    features: [
      'Secure online payment via SSLCommerz',
      'Branch-to-branch chain of custody',
      'Status history on every parcel',
      'Suspended-account protection',
    ],
    cta: { label: 'Book securely', href: '/customer/book' },
    tone: 'bg-accent-500',
  },
  {
    id: 'cod',
    icon: Banknote,
    eyebrow: 'Pay at the door',
    title: 'Cash on Delivery',
    text: 'Your customer pays at the door — product price plus delivery charge, collected safely by our riders.',
    features: [
      'Receiver pays product + delivery charge',
      'Delivery refused unless cash is recorded',
      'Set the product amount at booking',
      'Full collection shown in your dashboard',
    ],
    cta: { label: 'Choose COD', href: '/customer/book' },
    tone: 'bg-emerald-600',
  },
  {
    id: 'tracking',
    icon: Radar,
    eyebrow: 'No login needed',
    title: 'Live Tracking',
    text: 'Follow every step of the journey — booked, received, in transit, out for delivery and delivered.',
    features: [
      'Public tracking with just the tracking ID',
      'Branch-by-branch movement timeline',
      'Estimated delivery date on every parcel',
      'Share the ID — receivers can track too',
    ],
    cta: { label: 'Track a parcel', href: '/track' },
    tone: 'bg-violet-600',
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-14 mt-20 sm:space-y-20">
      {/* Hero */}
      <FadeIn>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 py-12 text-white shadow-2xl sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-70" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-accent-300">
              — Our Services —
            </p>
            <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
              Comprehensive Delivery Solutions
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              From documents to heavy packages, we deliver with care — across
              all 8 divisions of Bangladesh.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/customer/book" className="btn-accent btn-lg">
                <Package className="h-4 w-4" /> Book a Parcel{' '}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/fee"
                className="btn btn-lg border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                Delivery pricing
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Service details */}
      <div className="space-y-6">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;
          const flip = index % 2 === 1;
          return (
            <Reveal key={service.id}>
              <section
                id={service.id}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card"
              >
                <div
                  className={`grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-2 ${
                    flip ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg ${service.tone}`}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.2em] text-accent-600">
                      {service.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
                      {service.text}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={service.cta.href} className="btn-accent mt-6">
                      {service.cta.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="relative min-w-0 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-5 text-white sm:p-8">
                    <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-500/25 blur-2xl" />
                    <div className="relative">
                      <Icon className="h-10 w-10 text-accent-300" />
                      <p className="mt-6 break-words font-mono text-xs font-bold text-brand-200 sm:text-sm">
                        {service.id === 'express' && 'DHK-HQ → CTG-01 · ৳120'}
                        {service.id === 'secure' && 'SSLCommerz · protected'}
                        {service.id === 'cod' && 'Cash at the door · ৳'}
                        {service.id === 'tracking' && 'PP100001 · live'}
                      </p>
                      <p className="mt-2 break-words text-2xl font-extrabold tracking-tight sm:text-3xl">
                        {service.id === 'express' && '24–72h'}
                        {service.id === 'secure' && '100%'}
                        {service.id === 'cod' && 'COD'}
                        {service.id === 'tracking' && 'Real-time'}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {service.id === 'express' &&
                          'Typical nationwide delivery time'}
                        {service.id === 'secure' &&
                          'Secure handling on every booking'}
                        {service.id === 'cod' &&
                          'Collected safely by our riders'}
                        {service.id === 'tracking' &&
                          'Branch-by-branch movement timeline'}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      {/* Real impact strip */}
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
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 py-12 text-center text-white shadow-2xl sm:px-10">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
              Ready to Send Your Parcel?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
              Book in two minutes and follow your parcel all the way to the
              door.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/customer/book" className="btn-accent btn-lg">
                Book a Parcel <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="btn btn-lg border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                <Search className="h-4 w-4" /> Track a Parcel
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
