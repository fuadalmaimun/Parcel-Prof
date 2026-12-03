import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';
import { FadeIn } from '@/components/ui';

export const dynamic = 'force-dynamic';

const RULES = [
  {
    title: 'Delivery charges',
    text: 'Dhaka → Dhaka up to 1 kg costs ৳60. Any other route up to 1 kg costs ৳120, plus ৳20 for every extra kilogram — partial kilograms round up. The fee shown by the calculator is exactly what is charged at booking.',
  },
  {
    title: 'Cash on delivery',
    text: 'With COD, the receiver pays the product amount plus the delivery charge in cash at the door. If the cash is not recorded, the delivery is refused.',
  },
  {
    title: 'Cancellations',
    text: 'Customers may cancel a parcel while it is still Booked. After that only an administrator may cancel it. Delivered or already-cancelled parcels can never change status again.',
  },
  {
    title: 'Tracking & privacy',
    text: 'Public tracking shows only the tracking ID, status, dates, branch areas and movement history — never phone numbers, street addresses or payment details.',
  },
  {
    title: 'Payments',
    text: 'Prepaid parcels are paid online through SSLCommerz. Failed or cancelled payments can be retried with a fresh payment — a paid payment is never charged twice.',
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <FadeIn>
        <div className="rounded-3xl bg-navy-950 px-6 py-10 text-white shadow-xl sm:px-10">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/15">
            <FileText className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            The demo rules of the ParcelPro courier platform.
          </p>
        </div>
      </FadeIn>
      <div className="card space-y-5">
        {RULES.map((rule, i) => (
          <div key={rule.title} className={i > 0 ? 'border-t border-slate-100 pt-5' : ''}>
            <h2 className="font-bold text-navy-950">{rule.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{rule.text}</p>
          </div>
        ))}
        <Link href="/contact" className="btn-outline btn-sm mt-2 inline-flex">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to support
        </Link>
      </div>
    </div>
  );
}
