'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Linkedin,
  Package,
  Send,
  Twitter,
  Youtube,
} from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/fee' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'Express Delivery', href: '/services#express' },
  { label: 'Cash on Delivery', href: '/services#cod' },
  { label: 'Track Parcel', href: '/services#tracking' },
  { label: 'Coverage', href: '/branches' },
];

const SUPPORT_LINKS = [
  { label: 'Help Center', href: '/contact' },
  { label: 'FAQs', href: '/contact#faqs' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
];

const SOCIALS = [
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com', Icon: Youtube },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
  { label: 'X', href: 'https://x.com', Icon: Twitter },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer className="relative mt-16 overflow-hidden bg-navy-950 text-slate-300">
      <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-accent-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_0.9fr_1.1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
                <Package className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Parcel<span className="text-accent-500">Pro</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-400">
              Smart Delivery. Better Tomorrow.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-inset ring-white/10 transition hover:bg-accent-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Quick Links" links={QUICK_LINKS} />
          <FooterCol title="Our Services" links={SERVICE_LINKS} />
          <FooterCol title="Support" links={SUPPORT_LINKS} />

          <div>
            <p className="text-sm font-bold text-white">Subscribe for Updates</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Get the latest updates and offers.
            </p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                <CheckCircle2 className="h-4 w-4" /> You are subscribed!
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="w-full min-w-0 rounded-xl border-0 bg-white px-4 py-2.5 text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-accent-500 text-white shadow-accent-glow transition hover:bg-accent-600"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ParcelPro. All rights reserved.</p>
          <p>
            Made with <span className="text-accent-500">♥</span> in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-bold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((link) => (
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
  );
}
