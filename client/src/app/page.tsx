'use client';

import { useEffect, useState } from 'react';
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
  Headset,
  Laptop,
  MapPin,
  Package,
  PackageCheck,
  Radar,
  Search,
  Send,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { api, type Branch } from '@/lib/api';
import HeroVisual from '@/components/HeroVisual';
import { CountUp, Reveal } from '@/components/ui';

export const dynamic = 'force-dynamic';

const HERO_IMG =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop';

const SERVICES = [
  {
    icon: Truck,
    iconTone: 'bg-navy-900',
    title: 'Express Delivery',
    text: 'Fast & reliable delivery across Bangladesh.',
    href: '/services#express',
    action: 'Book now',
  },
  {
    icon: ShieldCheck,
    iconTone: 'bg-accent-500',
    title: 'Safe & Secure',
    text: 'Your parcels are in safe hands.',
    href: '/services#secure',
    action: 'Book now',
  },
  {
    icon: Banknote,
    iconTone: 'bg-navy-900',
    title: 'Cash on Delivery',
    text: 'Pay after delivery, collected at the door.',
    href: '/services#cod',
    action: 'Choose COD',
  },
  {
    icon: Headset,
    iconTone: 'bg-navy-900',
    title: '24/7 Support',
    text: 'Track anytime — always here to help.',
    href: '/services#tracking',
    action: 'Track now',
  },
];

const STEPS = [
  {
    icon: Laptop,
    title: 'Book Your Parcel',
    text: 'Fill up the booking form',
  },
  {
    icon: Package,
    title: 'We Pick It Up',
    text: 'Our team collects your parcel',
  },
  {
    icon: Truck,
    title: 'Track in Real-Time',
    text: 'Follow your parcel journey',
  },
  {
    icon: BadgeCheck,
    title: 'Get It Delivered',
    text: 'Safe and on time',
  },
];

const IMPACT = [
  { icon: Package, value: 10, suffix: '+', label: 'Branches' },
  { icon: MapPin, value: 8, suffix: '', label: 'Divisions' },
  { icon: Headset, value: 100, suffix: 'K+', label: 'Happy Customers' },
  { icon: BadgeCheck, value: 4.8, suffix: '/5', label: 'Customer Rating', decimals: 1 },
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
      <section className="relative overflow-hidden rounded-3xl bg-navy-950 text-white shadow-2xl">
        {/* Photo backdrop (right), navy fallback */}
        <HeroPhoto />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/10" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />

        <div className="relative grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-14">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur"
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
              <span className="text-accent-500">Delivered Beyond Boundaries.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base"
            >
              Experience smarter, faster and more reliable parcel delivery with
              ParcelPro.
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
              <a
                href="#track"
                className="btn btn-lg border border-white/30 bg-white/5 text-white backdrop-blur hover:bg-white/15"
              >
                <Search className="h-4 w-4" /> Track Your Parcel
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-semibold text-slate-200"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-accent-500" />
                Secure
                <br />
                Payments
              </span>
              <span className="hidden h-8 w-px bg-white/20 sm:block" />
              <span className="inline-flex items-center gap-2">
                <Banknote className="h-5 w-5 text-accent-500" />
                Cash on<br />Delivery
              </span>
              <span className="hidden h-8 w-px bg-white/20 sm:block" />
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent-500" />
                Nationwide
                <br />
                Coverage
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <p
              className="pointer-events-none absolute -top-10 right-0 rotate-3 text-center text-2xl font-black italic leading-tight text-white/90"
              style={{ fontFamily: 'cursive' }}
            >
              Fast Delivery
              <br />
              Happy You!
            </p>
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* ---------- Tracking card (overlaps hero) ---------- */}
      <Reveal className="-mt-24 sm:-mt-28">
        <section
          id="track"
          className="relative z-10 scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card-hover sm:p-6"
        >
          <form
            onSubmit={track}
            className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white shadow-accent-glow">
                <Search className="h-5 w-5" />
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
                className="input bg-slate-50 py-3.5 font-mono uppercase tracking-wide placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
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
        <div className="relative mt-8">
          <ParachuteDecor />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 0.07}>
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                  >
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-105 ${service.iconTone}`}
                    >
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
        </div>
      </section>

      {/* ---------- Fee calculator strip ---------- */}
      <section id="pricing" className="scroll-mt-24">
        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-navy-950 text-white shadow-xl">
            <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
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
                      Calculate your delivery fee in just a few clicks.
                    </p>
                  </div>
                </div>
              </div>
              <CompactFeeCalculator />
            </div>
          </div>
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
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-slate-200 lg:block" />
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
                <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy-900 shadow-soft ring-4 ring-slate-100">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -left-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent-500 text-[10px] font-extrabold text-white ring-2 ring-white">
                    {index + 1}
                  </span>
                </span>
                {index < STEPS.length - 1 && (
                  <ChevronRight className="pointer-events-none absolute right-[-1.4rem] top-4 hidden h-5 w-5 text-slate-300 lg:block" />
                )}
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
            <Link href="/customer/book" className="btn-accent">
              Book a Parcel <ArrowRight className="h-4 w-4" />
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
          <div className="grid gap-4 rounded-3xl bg-slate-100/80 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex items-center gap-5">
              <BangladeshMap />
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-navy-950">
                  Nationwide Coverage
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                  We deliver across all 8 divisions and 64 districts of
                  Bangladesh.
                </p>
                <Link href="/branches" className="btn-dark btn-sm mt-4">
                  View Coverage <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="text-center font-extrabold tracking-tight text-navy-950">
                Our Impact in Numbers
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {IMPACT.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="text-center">
                      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full text-navy-900">
                        <Icon className="h-6 w-6" />
                      </span>
                      <p className="mt-2 text-xl font-extrabold tracking-tight text-navy-950">
                        <CountUp
                          value={stat.value}
                          suffix={stat.suffix ?? ''}
                          decimals={'decimals' in stat ? (stat.decimals as number) : 0}
                        />
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- CTA ---------- */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-white shadow-2xl sm:px-10">
          <DashedFlight />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="flex items-center gap-5">
              <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-inset ring-white/15 sm:flex">
                <Send className="h-8 w-8 text-white" />
              </span>
              <div>
                <h2 className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Ready to Send Your Parcel?
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-300 lg:mx-0">
                  Join thousands of happy customers and experience the best
                  delivery service.
                </p>
              </div>
            </div>
            <Link href="/customer/book" className="btn-accent btn-lg shrink-0 shadow-xl">
              Book a Parcel <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ParcelBoxDecor />
        </section>
      </Reveal>
    </div>
  );
}

/** Photo backdrop for the hero with a graceful navy fallback. */
function HeroPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={HERO_IMG}
      alt=""
      aria-hidden="true"
      onError={() => setFailed(true)}
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-center sm:w-[58%] sm:[mask-image:linear-gradient(to_right,transparent,black_45%)]"
    />
  );
}

/** Compact real fee calculator in the reference strip style. */
function CompactFeeCalculator() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [weight, setWeight] = useState('1');
  const [quote, setQuote] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get<Branch[]>('/branches')
      .then(setBranches)
      .catch(() => undefined);
  }, []);

  const calculate = async () => {
    if (!from || !to || !weight) return;
    setBusy(true);
    try {
      const fee = await api.get<{ deliveryCharge: number }>(
        `/parcels/fee?from=${from}&to=${to}&weight=${weight}`,
      );
      setQuote(fee.deliveryCharge);
    } catch {
      setQuote(null);
    } finally {
      setBusy(false);
    }
  };

  const selectCls =
    'w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-3 pr-9 text-sm font-medium text-navy-950 shadow-sm focus:border-accent-500 focus:outline-none focus:ring-4 focus:ring-accent-500/15';
  return (
    <div className="rounded-2xl bg-white p-4 text-ink shadow-xl">
      <div className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="block">
          <span className="label">From</span>
          <span className="relative block">
            <select
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setQuote(null);
              }}
              className={selectCls}
            >
              <option value="">Select District</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.district} ({b.code})
                </option>
              ))}
            </select>
            <ChevronDown />
          </span>
        </label>
        <label className="block">
          <span className="label">To</span>
          <span className="relative block">
            <select
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setQuote(null);
              }}
              className={selectCls}
            >
              <option value="">Select District</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.district} ({b.code})
                </option>
              ))}
            </select>
            <ChevronDown />
          </span>
        </label>
        <label className="block">
          <span className="label">Package Weight</span>
          <span className="relative block">
            <select
              value={weight}
              onChange={(e) => {
                setWeight(e.target.value);
                setQuote(null);
              }}
              className={selectCls}
            >
              {['1', '2', '3', '5', '10'].map((w) => (
                <option key={w} value={w}>
                  {w} kg
                </option>
              ))}
            </select>
            <ChevronDown />
          </span>
        </label>
        <button
          type="button"
          onClick={calculate}
          disabled={!from || !to || busy}
          className="btn-accent shrink-0 px-6 py-3"
        >
          {busy ? '…' : 'Calculate'}
        </button>
      </div>
      {quote !== null && (
        <p className="mt-3 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700 ring-1 ring-inset ring-emerald-100">
          <CheckCircle2 className="mr-1.5 inline h-4 w-4" />
          Delivery charge: ৳{quote} —{' '}
          <Link href="/customer/book" className="underline">
            Book now
          </Link>
        </p>
      )}
    </div>
  );
}

function ChevronDown() {
  return (
    <svg
      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Parachute + boxes illustration built from icons (no external assets). */
function ParachuteDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 right-2 hidden items-start gap-2 opacity-90 lg:flex"
    >
      <span className="mt-10 flex flex-col items-center gap-1">
        <Package className="h-8 w-8 text-accent-500" />
        <PackageCheck className="h-6 w-6 text-brand-500" />
      </span>
      <span className="relative flex h-24 w-24 items-start justify-center">
        <svg viewBox="0 0 96 72" className="h-20 w-20 text-accent-500">
          <path
            d="M8 10 C 26 -6, 70 -6, 88 10 L 76 34 C 64 22, 32 22, 20 34 Z"
            fill="currentColor"
          />
          <line x1="24" y1="32" x2="40" y2="58" stroke="currentColor" strokeWidth="2" />
          <line x1="72" y1="32" x2="56" y2="58" stroke="currentColor" strokeWidth="2" />
          <rect x="34" y="58" width="28" height="12" rx="2" fill="#f97316" opacity="0.85" />
        </svg>
      </span>
    </div>
  );
}

/** Simplified Bangladesh silhouette with division pins (decorative). */
function BangladeshMap() {
  const pins = [
    { x: '38%', y: '18%' },
    { x: '58%', y: '26%' },
    { x: '70%', y: '38%' },
    { x: '46%', y: '42%' },
    { x: '60%', y: '52%' },
    { x: '34%', y: '60%' },
    { x: '52%', y: '70%' },
    { x: '64%', y: '80%' },
  ];
  return (
    <div aria-hidden="true" className="relative h-44 w-36 shrink-0">
      <svg viewBox="0 0 100 130" className="h-full w-full text-navy-900">
        <path
          d="M52 4 L66 10 L72 24 L68 34 L78 42 L74 58 L82 68 L76 84 L64 92 L66 108 L54 122 L42 116 L36 100 L24 94 L28 78 L20 66 L30 54 L26 40 L38 30 L44 16 Z"
          fill="currentColor"
          opacity="0.92"
        />
        <path
          d="M66 108 L54 122 L42 116 L40 108 L52 104 Z"
          fill="currentColor"
          opacity="0.7"
        />
      </svg>
      {pins.map((pin, i) => (
        <span
          key={i}
          className="absolute flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-500 ring-2 ring-white"
          style={{ left: pin.x, top: pin.y }}
        >
          <MapPin className="h-2.5 w-2.5 text-white" />
        </span>
      ))}
    </div>
  );
}

/** Dashed flight path with a paper plane (decorative). */
function DashedFlight() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-6 top-1/2 hidden h-16 w-56 -translate-y-1/2 text-white/40 md:block"
      viewBox="0 0 220 60"
      fill="none"
    >
      <path
        d="M4 52 C 60 52, 60 8, 120 12 S 180 30, 214 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
    </svg>
  );
}

/** Parcel box accent for the CTA banner (decorative). */
function ParcelBoxDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-6 right-6 hidden rotate-6 opacity-90 md:block"
    >
      <span className="flex h-20 w-24 items-center justify-center rounded-lg bg-accent-500 shadow-accent-glow">
        <Package className="h-9 w-9 text-white" />
      </span>
    </div>
  );
}
