import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { FadeIn } from '@/components/ui';

export const dynamic = 'force-dynamic';

const POINTS = [
  {
    title: 'What we collect',
    text: 'Your name, email, phone number and — for Google sign-in — your profile photo. Booking adds receiver name, phone, address and parcel details. Payments store transaction references, never card numbers (handled by SSLCommerz).',
  },
  {
    title: 'What stays private',
    text: 'Public tracking never exposes phone numbers, street addresses, staff identities or payment details — only the tracking ID, status, dates, branch areas and movement history.',
  },
  {
    title: 'How it is used',
    text: 'Your details are used only to operate deliveries: booking, branch routing, status updates and payment reconciliation. Operators see only parcels at their own branch.',
  },
  {
    title: 'Your control',
    text: 'Update your name and phone anytime from My profile. This demo stores data on our demo database; contact support@parcelpro.test with any privacy question.',
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <FadeIn>
        <div className="rounded-3xl bg-navy-950 px-6 py-10 text-white shadow-xl sm:px-10">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/15">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            How ParcelPro handles your data in this demo platform.
          </p>
        </div>
      </FadeIn>
      <div className="card space-y-5">
        {POINTS.map((point, i) => (
          <div key={point.title} className={i > 0 ? 'border-t border-slate-100 pt-5' : ''}>
            <h2 className="font-bold text-navy-950">{point.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{point.text}</p>
          </div>
        ))}
        <Link href="/contact" className="btn-outline btn-sm mt-2 inline-flex">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to support
        </Link>
      </div>
    </div>
  );
}
