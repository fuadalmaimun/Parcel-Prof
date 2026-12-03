'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircleQuestion,
  Phone,
} from 'lucide-react';
import { FadeIn, Reveal } from '@/components/ui';

export const dynamic = 'force-dynamic';

const FAQS = [
  {
    q: 'How much does delivery cost?',
    a: 'Dhaka → Dhaka up to 1 kg is ৳60. Any other route up to 1 kg is ৳120, plus ৳20 for every extra kilogram (partial kg rounds up). Use the fee calculator on the homepage for an instant quote.',
  },
  {
    q: 'How do I track my parcel?',
    a: 'Enter your tracking ID (e.g. PP100001) in the Track Your Parcel box — no login needed. You will see the route, current branch and full movement timeline.',
  },
  {
    q: 'What is Cash on Delivery (COD)?',
    a: 'With COD, your receiver pays the product price plus the delivery charge in cash at the door. Our rider collects it and it is recorded against your parcel.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Typically 24–72 hours nationwide, door to door. Every parcel shows an estimated delivery date when you track it.',
  },
  {
    q: 'Can I cancel a booking?',
    a: 'Customers can cancel while a parcel is still at the "Booked" stage. After that, only an administrator can cancel it — delivered parcels can never be cancelled.',
  },
  {
    q: 'How do I pay online?',
    a: 'Choose prepaid at booking and pay securely through SSLCommerz (cards, bKash, Nagad and more). A demo instant-pay option is available in this demo build.',
  },
];

export default function ContactPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-14 mt-20 sm:space-y-20">
      <FadeIn>
        <section className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-white shadow-2xl sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-70" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-accent-300">
              — Contact —
            </p>
            <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
              We Are Here to <span className="text-accent-500">Help.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Reach our team for booking help, tracking questions or branch
              support.
            </p>
          </div>
        </section>
      </FadeIn>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: MapPin,
            title: 'Head Office',
            lines: ['Dhaka HQ', 'House 12, Road 5, Dhanmondi, Dhaka'],
            action: { label: 'View branches', href: '/branches' },
          },
          {
            icon: Phone,
            title: 'Hotline',
            lines: ['01700-000001', 'Sat–Thu, 9am–8pm'],
            action: { label: 'Track a parcel', href: '/track' },
          },
          {
            icon: Mail,
            title: 'Email',
            lines: ['support@parcelpro.test', 'We reply within 24 hours'],
            action: { label: 'Delivery pricing', href: '/fee' },
          },
        ].map((card, index) => {
          const Icon = card.icon;
          return (
            <Reveal key={card.title} delay={index * 0.06}>
              <div className="card-hover flex h-full flex-col items-center p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-50 text-accent-600 ring-1 ring-inset ring-accent-100">
                  <Icon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-bold text-navy-950">{card.title}</h2>
                {card.lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-slate-500">
                    {line}
                  </p>
                ))}
                <Link
                  href={card.action.href}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-accent-600"
                >
                  {card.action.label} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section id="faqs" className="scroll-mt-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-accent-600">
              <MessageCircleQuestion className="h-4 w-4" /> FAQs
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>
        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={faq.q} delay={index * 0.04}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white shadow-card transition-colors ${
                    isOpen ? 'border-accent-200' : 'border-slate-200/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-navy-950">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-accent-600 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-500">
                      {faq.a}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" /> Still stuck? Email us anytime at
            support@parcelpro.test
          </p>
        </Reveal>
      </section>
    </div>
  );
}
