import Link from 'next/link';
import {
  ArrowUpRight,
  Banknote,
  Building2,
  CreditCard,
  Mail,
  MapPin,
  Package,
  Phone,
  Radar,
  ShieldCheck,
  Truck,
} from 'lucide-react';

const SERVICE_LINKS = [
  { label: 'Express delivery', href: '/services#express', icon: Truck },
  { label: 'Safe & secure', href: '/services#secure', icon: ShieldCheck },
  { label: 'Cash on delivery', href: '/services#cod', icon: Banknote },
  { label: 'Live parcel tracking', href: '/services#tracking', icon: Radar },
];

const COMPANY_LINKS = [
  { label: 'Track a parcel', href: '/track' },
  { label: 'Delivery pricing', href: '/fee' },
  { label: 'Our branches', href: '/branches' },
  { label: 'Create an account', href: '/register' },
];

const ACCOUNT_LINKS = [
  { label: 'Login', href: '/login' },
  { label: 'Register', href: '/register' },
  { label: 'My parcels', href: '/customer/parcels' },
  { label: 'My payments', href: '/customer/payments' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-navy-950 text-slate-300">
      <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/15">
                <Package className="h-5 w-5 text-white" />
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy-950 bg-accent-500" />
              </span>
              <span>
                <span className="block text-xl font-extrabold tracking-tight text-white">
                  Parcel<span className="text-brand-300">Pro</span>
                </span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-slate-500">
                  Bangla Express Courier Ltd.
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Delivering beyond boundaries — fast, tracked courier delivery to
              every division of Bangladesh, with cash on delivery and secure
              online payment.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>
                  Head office — Dhaka HQ
                  <span className="block text-xs text-slate-500">
                    House 12, Road 5, Dhanmondi, Dhaka
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-300" />
                <span>Demo hotline: 01700-000001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-300" />
                <span>support@parcelpro.test</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-slate-400 transition hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5 text-slate-600 transition group-hover:text-brand-300" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Account
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ACCOUNT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Delivery charges
            </p>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs text-slate-400">Dhaka → Dhaka</p>
                <p className="mt-0.5 text-lg font-extrabold text-white">
                  ৳60 <span className="text-xs font-medium text-slate-500">/ up to 1 kg</span>
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs text-slate-400">Any other route</p>
                <p className="mt-0.5 text-lg font-extrabold text-white">
                  ৳120 <span className="text-xs font-medium text-slate-500">/ up to 1 kg</span>
                </p>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <CreditCard className="h-3.5 w-3.5" /> +৳20 per extra kg
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} ParcelPro — a demo courier platform for
            Bangla Express Courier Ltd.
          </p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" /> 10 branches · 8 divisions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" /> SSLCommerz sandbox
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
