import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FeeCalculator from '../../components/FeeCalculator.tsx';

const SERVICES = [
  {
    icon: '🚚',
    tone: 'bg-brand-50 text-brand-700',
    title: 'Nationwide coverage',
    text: '10 branches across all 8 divisions — Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur and Mymensingh.',
  },
  {
    icon: '💵',
    tone: 'bg-amber-50 text-amber-700',
    title: 'Cash on Delivery',
    text: 'Your customers pay at the door — product price plus delivery charge, collected safely by our riders.',
  },
  {
    icon: '🔒',
    tone: 'bg-emerald-50 text-emerald-700',
    title: 'Secure online payment',
    text: 'Prepay with bKash, Nagad, cards and more through SSLCommerz, or pay cash on delivery.',
  },
  {
    icon: '📍',
    tone: 'bg-violet-50 text-violet-700',
    title: 'Live tracking',
    text: 'Follow every step of your parcel — booked, received, in transit, out for delivery, delivered.',
  },
];

const STEPS = [
  {
    n: '1',
    title: 'Create a free account',
    text: 'Register as a customer in under a minute — no paperwork.',
  },
  {
    n: '2',
    title: 'Book & pay',
    text: 'Enter receiver details, see the exact fee up front, pay online or choose COD.',
  },
  {
    n: '3',
    title: 'Track to the door',
    text: 'Share the tracking ID and watch the parcel move branch by branch.',
  },
];

const STATS = [
  { value: '10', label: 'Branches nationwide' },
  { value: '8', label: 'Divisions covered' },
  { value: '৳60', label: 'Delivery from' },
  { value: '24–72h', label: 'Typical delivery' },
];

export default function Home() {
  const [trackingId, setTrackingId] = useState('');
  const navigate = useNavigate();

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="hero-dots relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-accent-500/20 blur-2xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Delivering across Bangladesh today
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Fast, reliable courier across Bangladesh
          </h1>
          <p className="mt-3 max-w-xl text-base text-brand-100 sm:text-lg">
            ParcelPro delivers your parcels from Dhaka to every division — with
            live tracking, cash on delivery, and online payment via SSLCommerz.
          </p>

          <form
            className="mt-7 flex max-w-xl flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (trackingId.trim())
                navigate(`/track/${trackingId.trim().toUpperCase()}`);
            }}
          >
            <input
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter tracking ID (e.g. PP100001)"
              className="input flex-1 border-0 py-3 shadow-lg"
            />
            <button className="btn-accent px-6 py-3 text-base shadow-lg">
              Track parcel →
            </button>
          </form>
          <p className="mt-3 text-xs text-brand-200">
            No login needed to track — just the tracking ID from your booking.
          </p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="card py-4 text-center">
            <p className="text-2xl font-extrabold tracking-tight text-brand-700 sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
              {s.label}
            </p>
          </div>
        ))}
      </section>

      {/* Services */}
      <section>
        <h2 className="section-title text-xl sm:text-2xl">Why send with ParcelPro?</h2>
        <p className="page-sub">
          Everything a small business or a family needs to send a parcel with confidence.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="card-hover">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl ${s.tone}`}>
                {s.icon}
              </span>
              <h3 className="mt-3 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fee calculator */}
      <section>
        <h2 className="section-title text-xl sm:text-2xl">How much will it cost?</h2>
        <p className="page-sub">
          Dhaka → Dhaka up to 1 kg ৳60 · any other route up to 1 kg ৳120 · +৳20 per extra kg.
        </p>
        <div className="mt-4">
          <FeeCalculator />
        </div>
      </section>

      {/* How it works */}
      <section className="card">
        <h2 className="section-title text-xl">How it works</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-base font-extrabold text-white shadow-md">
                {s.n}
              </span>
              <h3 className="mt-3 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
          <Link to="/register" className="btn-primary">
            Create a free account
          </Link>
          <Link to="/branches" className="btn-outline">
            Find a branch near you
          </Link>
        </div>
      </section>

      {/* CTA band */}
      <section className="rounded-2xl bg-brand-800 px-6 py-8 text-center text-white shadow-lg sm:px-10">
        <h2 className="text-xl font-extrabold sm:text-2xl">
          Ready to send your first parcel?
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-brand-100">
          Book in 2 minutes, pay online or cash on delivery, and track it all
          the way to the door.
        </p>
        <Link
          to="/customer/book"
          className="btn-accent mt-5 px-6 py-3 text-base"
        >
          Book a parcel now →
        </Link>
      </section>
    </div>
  );
}
