'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  Headset,
  MapPin,
  Package,
  PackagePlus,
  Radar,
  Search,
  ShieldCheck,
  Truck,
  UserPlus,
  Wallet,
} from 'lucide-react';
import FeeCalculator from '@/components/FeeCalculator';
import HeroVisual from '@/components/HeroVisual';
import { CountUp, FadeIn, Reveal } from '@/components/ui';

export const dynamic = 'force-dynamic';

/* Real services — every card links to a real page. */
const SERVICES = [
  {
    icon: Truck,
    title: 'Express Delivery',
    text: 'Fast & reliable delivery across Bangladesh.',
    href: '/services#express',
    action: 'Book now',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Secure',
    text: 'Your parcels are in safe hands.',
    href: '/services#secure',
    action: 'Book now',
  },
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    text: 'Pay after delivery, collected at the door.',
    href: '/services#cod',
    action: 'Choose COD',
  },
  {
    icon: Headset,
    title: 'Live Tracking',
    text: 'Follow every step of the journey.',
    href: '/services#tracking',
    action: 'Track now',
  },
];

/* The real booking flow, in four steps. */
const STEPS = [
  {
    icon: UserPlus,
    title: 'Create an Account',
    text: 'Register free in under a minute.',
  },
  {
    icon: PackagePlus,
    title: 'Book Your Parcel',
    text: 'Pick the route, weight and receiver.',
  },
  {
    icon: Wallet,
    title: 'Pay or Select COD',
    text: 'Prepay online or cash on delivery.',
  },
  {
    icon: MapPin,
    title: 'Track Your Delivery',
    text: 'Watch it move branch to branch.',
  },
];

/* Real figures from the business — no invented statistics. */
const IMPACT = [
  { icon: Package, value: 10, suffix: '', label: 'Branches' },
  { icon: MapPin, value: 8, suffix: '', label: 'Divisions' },
  { icon: Banknote, value: 60, prefix: '৳', label: 'Starting Fee' },
  { icon: Clock, value: 24, suffix: '–72h', label: 'Delivery Time' },
];

const DIVISIONS = [
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
];

export default function Home() {
  const [trackingId, setTrackingId] = useState('');
  const router = useRouter();

  const track = (event: React.FormEvent) => {
    event.preventDefault();
    if (trackingId.trim()) {
      router.push(`/track/${trackingId.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* ---------- Hero ---------- */}
      <FadeIn>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 pb-24 pt-10 text-white shadow-2xl sm:px-10 sm:pb-28 sm:pt-14 lg:px-14">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-70" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />
          {/* orange corner glow, like the reference */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-500/25 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-brand-100 backdrop-blur"
              >
                <MapPin className="h-3.5 w-3.5 text-accent-400" />
                Delivering Across Bangladesh
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="mt-5 max-w-2xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
              >
                Your Parcels. Our Priority.{' '}
                <span className="text-accent-400">
                  Delivered Beyond Boundaries.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base"
              >
                Experience smarter, faster and more reliable parcel delivery
                with ParcelPro — nationwide courier with live tracking, cash
                on delivery and secure online payment.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-7 flex flex-col gap-3 sm:flex-row"
              >
                <Link href="/customer/book" className="btn-accent btn-lg">
                  <Package className="h-4 w-4" /> Book a Parcel{' '}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#track" className="btn btn-lg border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">
                  <Search className="h-4 w-4" /> Track Your Parcel
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[12px] font-semibold text-slate-300"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-accent-400" />
                  Secure
                  <br className="sm:hidden" /> Payments
                </span>
                <span className="hidden h-8 w-px bg-white/15 sm:block" />
                <span className="inline-flex items-center gap-2">
                  <Banknote className="h-5 w-5 text-accent-400" />
                  Cash on
                  <br className="sm:hidden" /> Delivery
                </span>
                <span className="hidden h-8 w-px bg-white/15 sm:block" />
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent-400" />
                  Nationwide
                  <br className="sm:hidden" /> Coverage
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeroVisual />
            </motion.div>
          </div>
        </section>
      </FadeIn>

      {/* ---------- Tracking card (overlaps hero) ---------- */}
      <Reveal className="-mt-24 sm:-mt-32">
        <section
          id="track"
          className="relative z-10 scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card-hover sm:p-7"
        >
          <form
            onSubmit={track}
            className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent-600 ring-1 ring-inset ring-accent-100">
                <Radar className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <h2 className="font-extrabold tracking-tight text-navy-950">
                  Track Your Parcel
                </h2>
                <p className="truncate text-xs text-slate-500">
                  Enter your tracking number to get real-time updates
                </p>
              </div>
            </div>
            <div className="relative w-full lg:max-w-md">
              <input
                value={trackingId}
                onChange={(event) => setTrackingId(event.target.value)}
                placeholder="Enter tracking number…"
                aria-label="Tracking ID"
                className="input py-3.5 font-mono uppercase tracking-wide placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
              />
            </div>
            <button className="btn-accent shrink-0 px-6 py-3.5 shadow-lg">
              <Search className="h-4 w-4" /> Track Now
            </button>
          </form>
        </section>
      </Reveal>

      {/* ---------- Services ---------- */}
      <section id="services" className="scroll-mt-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-accent-600">
              — Our Services —
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
              Comprehensive Delivery Solutions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
              From documents to heavy packages, we deliver with care.
            </p>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.07}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-card-hover"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white transition-colors duration-300 group-hover:bg-accent-500">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-bold text-navy-950">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate-500">
                    {service.text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-accent-600">
                    {service.action}
                    <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- Fee calculator ---------- */}
      <section id="pricing" className="scroll-mt-24">
        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-navy-950 text-white shadow-xl">
            <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative">
                <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-brand-500/25 blur-3xl" />
                <div className="relative flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-accent-glow">
                    <Calculator className="h-7 w-7" />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                      Delivery Fee Calculator
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      Calculate your delivery fee in just a few clicks — the
                      exact same calculation is used when you book.
                    </p>
                    <Link
                      href="/fee"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent-300 transition hover:text-accent-200"
                    >
                      Full pricing guide <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-1.5 text-ink">
                <MiniFeeCTA />
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="mt-6">
          <FeeCalculator />
        </Reveal>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how-it-works" className="scroll-mt-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-accent-600">
              — How It Works —
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
              Simple Steps to Send Your Parcel
            </h2>
          </div>
        </Reveal>
        <div className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-accent-200 via-accent-300 to-brand-200 lg:block" />
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative text-center"
              >
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-white shadow-soft ring-4 ring-accent-100">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent-500 text-[10px] font-extrabold text-white ring-2 ring-white">
                    {index + 1}
                  </span>
                </span>
                <h3 className="mt-4 font-bold text-navy-950">{step.title}</h3>
                <p className="mx-auto mt-1.5 max-w-[230px] text-[13px] leading-relaxed text-slate-500">
                  {step.text}
                </p>
              </motion.div>
            );
          })}
        </div>
        <Reveal className="mt-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-accent">
              Create a free account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/branches" className="btn-outline">
              Find a branch near you
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ---------- Coverage + impact ---------- */}
      <section id="coverage" className="scroll-mt-24">
        <Reveal>
          <div className="grid gap-4 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-navy-950">
                Nationwide Coverage
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                We deliver across all 8 divisions of Bangladesh — from Dhaka
                HQ to every corner of the country.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {DIVISIONS.map((division) => (
                  <span
                    key={division}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 ring-1 ring-inset ring-slate-200"
                  >
                    <MapPin className="h-3 w-3 text-accent-600" />
                    {division}
                  </span>
                ))}
              </div>
              <Link href="/branches" className="btn-dark btn-sm mt-5">
                View Coverage <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-inset ring-slate-100">
              <h3 className="text-center font-extrabold tracking-tight text-navy-950">
                Our Impact in Numbers
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {IMPACT.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="text-center">
                      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-soft ring-1 ring-inset ring-slate-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-2 text-xl font-extrabold tracking-tight text-navy-950">
                        <CountUp
                          value={stat.value}
                          prefix={'prefix' in stat ? (stat.prefix as string) : ''}
                          suffix={stat.suffix ?? ''}
                        />
                        {stat.value === 10 ? '+' : ''}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                Real figures — 10 branches across every division
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- CTA ---------- */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 py-12 text-white shadow-2xl sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div>
              <h2 className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ready to Send Your Parcel?
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0">
                Join thousands of happy customers and experience the best
                delivery service.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href="/customer/book" className="btn-accent btn-lg shadow-xl">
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
          <p className="relative mt-6 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400">
            <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
            Trusted by customers across 8 divisions · 10 branches nationwide
          </p>
        </section>
      </Reveal>
    </div>
  );
}

/** Compact route shortcut that scrolls to the full calculator below. */
function MiniFeeCTA() {
  return (
    <div className="flex flex-col items-stretch gap-2 rounded-xl bg-slate-50 p-3 sm:flex-row sm:items-center">
      <p className="flex flex-1 items-center gap-2 px-2 text-sm font-semibold text-slate-600">
        <Truck className="h-4 w-4 shrink-0 text-brand-600" />
        Dhaka → Dhaka ৳60 · Other routes ৳120 · +৳20 / extra kg
      </p>
      <a href="#pricing" className="btn-primary btn-sm shrink-0">
        Calculate <ArrowRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
