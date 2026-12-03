'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  PackagePlus,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  UserPlus,
  Wallet,
} from 'lucide-react';
import FeeCalculator from '@/components/FeeCalculator';
import HeroVisual from '@/components/HeroVisual';
import {
  CountUp,
  FadeIn,
  Reveal,
  SectionHeading,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

const SERVICES = [
  {
    icon: Truck,
    tone: 'bg-brand-50 text-brand-600 ring-brand-100',
    title: 'Nationwide Delivery',
    text: '10 branches across all 8 divisions — Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur and Mymensingh.',
    href: '/customer/book',
    action: 'Book a delivery',
  },
  {
    icon: Banknote,
    tone: 'bg-accent-50 text-accent-600 ring-accent-100',
    title: 'Cash on Delivery',
    text: 'Your customer pays at the door — product price plus delivery charge, collected safely by our riders.',
    href: '/customer/book',
    action: 'Choose COD',
  },
  {
    icon: ShieldCheck,
    tone: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    title: 'Secure Online Payment',
    text: 'Prepay with cards, bKash, Nagad and more through SSLCommerz — or let the receiver pay cash on delivery.',
    href: '/customer/book',
    action: 'Pay securely',
  },
  {
    icon: Radar,
    tone: 'bg-violet-50 text-violet-600 ring-violet-100',
    title: 'Real-time Parcel Tracking',
    text: 'Follow every step of the journey — booked, received, in transit, out for delivery and delivered.',
    href: '/track',
    action: 'Track a parcel',
  },
];

const STEPS = [
  {
    icon: UserPlus,
    title: 'Create an Account',
    text: 'Register free in under a minute with just your name, email and phone.',
  },
  {
    icon: PackagePlus,
    title: 'Book Your Parcel',
    text: 'Pick the route and weight, then add receiver details and a description.',
  },
  {
    icon: Wallet,
    title: 'Pay or Select COD',
    text: 'Prepay securely online, or choose cash on delivery for your receiver.',
  },
  {
    icon: MapPin,
    title: 'Track Your Delivery',
    text: 'Share the tracking ID and watch the parcel move branch by branch.',
  },
];

const STATS = [
  {
    icon: Building2,
    value: 10,
    prefix: '',
    suffix: '',
    label: 'Branches Nationwide',
    detail: 'Across every division',
    tone: 'brand' as const,
  },
  {
    icon: MapPin,
    value: 8,
    prefix: '',
    suffix: '',
    label: 'Divisions Covered',
    detail: 'Dhaka to Rangpur',
    tone: 'sky' as const,
  },
  {
    icon: Banknote,
    value: 60,
    prefix: '৳',
    suffix: '',
    label: 'Starting Delivery Fee',
    detail: 'Dhaka → Dhaka, up to 1 kg',
    tone: 'amber' as const,
  },
  {
    icon: Clock,
    value: 24,
    prefix: '',
    suffix: '–72h',
    label: 'Typical Delivery Time',
    detail: 'Nationwide, door to door',
    tone: 'emerald' as const,
  },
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
    <div className="space-y-16 sm:space-y-20 lg:space-y-24">
      {/* Hero */}
      <FadeIn>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 py-10 text-white shadow-2xl sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-70" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-brand-600/10 to-transparent" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-brand-100 backdrop-blur"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Delivering across Bangladesh today
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="mt-5 max-w-2xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
              >
                Delivering{' '}
                <span className="bg-gradient-to-r from-brand-300 via-white to-accent-300 bg-clip-text text-transparent">
                  Beyond Boundaries.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base"
              >
                Nationwide courier delivery from Dhaka to every division — with
                live parcel tracking, cash on delivery and secure online
                payment, all in one place.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                onSubmit={track}
                className="mt-7 max-w-xl rounded-2xl border border-white/15 bg-white/10 p-1.5 backdrop-blur-md"
              >
                <div className="flex flex-col gap-1.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={trackingId}
                      onChange={(event) => setTrackingId(event.target.value)}
                      placeholder="Enter tracking ID (e.g. PP100001)"
                      aria-label="Tracking ID"
                      className="w-full rounded-xl border-0 bg-white py-3.5 pl-11 pr-4 text-base font-semibold text-navy-950 shadow-sm placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-400 sm:text-sm"
                    />
                  </div>
                  <button className="btn-accent shrink-0 rounded-xl px-6 py-3.5 text-sm shadow-lg">
                    Track parcel <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.form>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-400"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  No login needed to track
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-300" />
                  Secure payments
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Banknote className="h-3.5 w-3.5 text-accent-300" />
                  COD available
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

      {/* Statistics */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          const tones: Record<string, string> = {
            brand: 'bg-brand-50 text-brand-600 ring-brand-100',
            sky: 'bg-sky-50 text-sky-600 ring-sky-100',
            amber: 'bg-amber-50 text-amber-600 ring-amber-100',
            emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
          };
          return (
            <Reveal key={stat.label} delay={index * 0.06}>
              <div className="card-hover h-full !p-4 sm:!p-5">
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-inset sm:h-10 sm:w-10 ${tones[stat.tone]}`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-slate-200" />
                </div>
                <p className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-1 text-xs font-semibold text-navy-900 sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-0.5 hidden text-[11px] text-slate-400 sm:block">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Logistics built around your business"
            sub="Everything a small business or a family needs to send a parcel with confidence — from first booking to final delivery."
            align="center"
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.07}>
                <Link
                  href={service.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
                >
                  <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />
                  <div className="relative flex items-start justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-inset ${service.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </div>
                  <h3 className="relative mt-4 font-bold text-navy-950">
                    {service.title}
                  </h3>
                  <p className="relative mt-1.5 flex-1 text-[13px] leading-relaxed text-slate-500">
                    {service.text}
                  </p>
                  <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                    {service.action}
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Fee calculator */}
      <section id="pricing" className="scroll-mt-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Transparent pricing"
              title="Know the delivery fee before you book"
              sub="Pick a route and weight for an instant quote. The exact same calculation is used when you book."
            />
            <Link href="/fee" className="btn-outline btn-sm">
              Full pricing guide <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="mt-6">
          <FeeCalculator />
        </Reveal>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-50" />
            <div className="relative">
              <SectionHeading
                eyebrow="How it works"
                title="From booking to doorstep in four steps"
                sub="No paperwork, no phone calls — just a few clicks and your parcel is on its way."
                align="center"
              />

              <div className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-brand-200 via-brand-300 to-accent-200 lg:block" />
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
                      <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-100 bg-white text-brand-600 shadow-soft ring-4 ring-white">
                        <Icon className="h-6 w-6" />
                        <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-[10px] font-extrabold text-white ring-2 ring-white">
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

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-7">
                <Link href="/register" className="btn-primary">
                  Create a free account <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/branches" className="btn-outline">
                  Find a branch near you
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Final CTA */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 px-6 py-12 text-center text-white shadow-2xl sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur">
              <Package className="h-7 w-7 text-brand-200" />
            </span>
            <h2 className="mt-5 text-balance text-2xl font-extrabold tracking-tight sm:text-4xl">
              Ready to deliver beyond boundaries?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              Book in two minutes, pay online or choose cash on delivery, and
              follow your parcel all the way to the door.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/customer/book" className="btn-accent btn-lg shadow-xl">
                Book a parcel now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="btn btn-lg border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                <Search className="h-4 w-4" /> Track a parcel
              </Link>
            </div>
            <p className="mt-5 text-[11px] font-medium text-slate-400">
              Trusted by customers across 8 divisions · 10 branches nationwide
            </p>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
