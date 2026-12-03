'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Banknote,
  Calculator,
  CheckCircle2,
  Info,
  Package,
  Scale,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import FeeCalculator from '@/components/FeeCalculator';
import { FadeIn, Reveal, SectionHeading } from '@/components/ui';

export const dynamic = 'force-dynamic';

const RULES = [
  {
    icon: Package,
    title: 'Dhaka → Dhaka',
    value: '৳60',
    sub: 'Up to 1 kg for same-city deliveries.',
    tone: 'bg-brand-50 text-brand-600 ring-brand-100',
  },
  {
    icon: Truck,
    title: 'Any other route',
    value: '৳120',
    sub: 'Up to 1 kg between all other branches.',
    tone: 'bg-sky-50 text-sky-600 ring-sky-100',
  },
  {
    icon: Scale,
    title: 'Each extra kg',
    value: '+৳20',
    sub: 'Partial kilograms round up — 2.5 kg counts as 3 kg.',
    tone: 'bg-accent-50 text-accent-600 ring-accent-100',
  },
];

export default function FeePage() {
  return (
    <div className="space-y-8 mt-10 mb-20 max-w-7xl px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">
              <Calculator className="h-3.5 w-3.5" /> Transparent pricing
            </p>
            <h1 className="page-title mt-2">Delivery fee</h1>
            <p className="page-sub">
              See the exact delivery charge before you book — no hidden fees.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Secure payments
          </span>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <FeeCalculator />
      </FadeIn>

      <Reveal>
        <SectionHeading
          eyebrow="How it works"
          title="Simple, predictable delivery charges"
          sub="The fee depends only on the route and the parcel weight. Cash on delivery adds the product amount, paid by the receiver."
        />
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-3">
        {RULES.map((rule, index) => {
          const Icon = rule.icon;
          return (
            <Reveal key={rule.title} delay={index * 0.06}>
              <div className="card h-full">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ring-inset ${rule.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-xs font-semibold text-slate-500">
                  {rule.title}
                </p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight text-navy-950">
                  {rule.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {rule.sub}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="min-w-0 lg:col-span-2">
          <div className="card h-full">
            <h2 className="section-title">Worked examples</h2>
            <p className="mt-1 text-xs text-slate-500">
              The same calculation is applied automatically when you book.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">Route</th>
                    <th className="px-4 py-2.5">Weight</th>
                    <th className="px-4 py-2.5">Calculation</th>
                    <th className="px-4 py-2.5 text-right">Charge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                  <tr>
                    <td className="px-4 py-3 font-medium text-navy-950">Dhaka → Dhaka</td>
                    <td className="px-4 py-3">1 kg</td>
                    <td className="px-4 py-3">Base charge</td>
                    <td className="px-4 py-3 text-right font-bold text-navy-950">৳60</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-navy-950">Dhaka → Dhaka</td>
                    <td className="px-4 py-3">2.5 kg</td>
                    <td className="px-4 py-3">৳60 + 2 × ৳20</td>
                    <td className="px-4 py-3 text-right font-bold text-navy-950">৳100</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-navy-950">
                      Dhaka → Chattogram
                    </td>
                    <td className="px-4 py-3">1 kg</td>
                    <td className="px-4 py-3">Base charge</td>
                    <td className="px-4 py-3 text-right font-bold text-navy-950">৳120</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-navy-950">
                      Dhaka → Chattogram
                    </td>
                    <td className="px-4 py-3">2.5 kg</td>
                    <td className="px-4 py-3">৳120 + 2 × ৳20</td>
                    <td className="px-4 py-3 text-right font-bold text-navy-950">৳160</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Partial kilograms round up. A parcel of 2.5 kg is charged as 3 kg,
              so it includes 2 extra kilograms.
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-6 text-white shadow-card">
            <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-accent-500/20 blur-2xl" />
            <div className="relative">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                <Banknote className="h-5 w-5 text-accent-300" />
              </span>
              <h2 className="mt-4 text-lg font-extrabold">Cash on delivery</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                With COD, the receiver pays the delivery charge plus the product
                amount in cash at the door.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                {[
                  'Full amount collected by the rider',
                  'Delivery is refused unless the cash is recorded',
                  'Product amount is set at booking',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/customer/book"
                className="btn-accent btn-sm mt-5 w-full"
              >
                Book with a quote <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
