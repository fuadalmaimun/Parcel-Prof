'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  House,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPinned,
  Menu,
  Package,
  Receipt,
  Search,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import { dashboardPathFor, useAuth } from '@/context/AuthContext';
import { UserAvatar } from '@/components/ui';

const NAV_LINKS = [
  { label: 'Home', href: '/', icon: House },
  { label: 'Pricing', href: '/fee', icon: Receipt },
  { label: 'About', href: '/about', icon: Building2 },
  { label: 'Contact', href: '/contact', icon: MapPinned },
];

const SERVICE_MENU = [
  { label: 'Express Delivery', href: '/services#express', text: 'Fast nationwide delivery' },
  { label: 'Safe & Secure', href: '/services#secure', text: 'Protected parcels & payments' },
  { label: 'Cash on Delivery', href: '/services#cod', text: 'Pay at the door' },
  { label: 'Live Tracking', href: '/services#tracking', text: 'Follow every step' },
];

function isActive(pathname: string, href: string) {
  if (href.startsWith('/#')) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Services dropdown (desktop) with the four real service pages. */
function ServicesMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const active = pathname === '/services' || pathname.startsWith('/services');
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href="/services"
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
          active
            ? 'text-accent-600'
            : 'text-slate-600 hover:bg-slate-50 hover:text-navy-950'
        }`}
      >
        Services
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
        />
        {active && (
          <motion.span
            layoutId="navbar-active"
            className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-accent-500"
          />
        )}
      </Link>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 top-full w-72 pt-2"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
              {SERVICE_MENU.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 transition hover:bg-slate-50"
                >
                  <span className="block text-sm font-bold text-navy-950">
                    {item.label}
                  </span>
                  <span className="block text-xs text-slate-500">
                    {item.text}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const home = user ? dashboardPathFor(user.role) : '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!profileOpen) return;
    const onClick = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProfileOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [profileOpen]);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    router.push('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? 'border-slate-200/80 bg-white/90 shadow-soft backdrop-blur-xl'
          : 'border-transparent bg-white/75 backdrop-blur-md'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center gap-3 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        <Link href={home} className="group flex shrink-0 items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-brand-700 shadow-soft ring-1 ring-inset ring-white/20 transition-transform duration-300 group-hover:scale-105">
            <Package className="h-5 w-5 text-white" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-accent-500" />
          </span>
          <span className="leading-none">
            <span className="block text-[19px] font-extrabold tracking-tight text-navy-950">
              Parcel<span className="text-brand-600">Pro</span>
            </span>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Courier &amp; Logistics
            </span>
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {NAV_LINKS.slice(0, 1).map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'text-accent-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-950'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active"
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-accent-500"
                  />
                )}
              </Link>
            );
          })}
          <ServicesMenu pathname={pathname} />
          {NAV_LINKS.slice(1).map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'text-accent-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-950'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active"
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-accent-500"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <Link
                href={dashboardPathFor(user.role)}
                className="btn-outline btn-sm hidden sm:inline-flex"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Dashboard
              </Link>
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-2.5 shadow-soft transition hover:border-slate-300 hover:shadow"
                >
                  <UserAvatar name={user.name} photo={user.photo} size="sm" />
                  <span className="hidden max-w-[110px] truncate text-xs font-semibold text-navy-950 md:block">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                      profileOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                    >
                      <div className="rounded-xl bg-slate-50 px-3 py-2.5">
                        <p className="truncate text-sm font-bold text-navy-950">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">{user.email}</p>
                        <span className="mt-1.5 inline-flex rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">
                          {user.role}
                        </span>
                      </div>
                      <div className="mt-1.5 space-y-0.5">
                        <Link
                          href={dashboardPathFor(user.role)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
                        >
                          <LayoutDashboard className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link
                          href="/profile"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
                        >
                          <UserRound className="h-4 w-4" /> My profile
                        </Link>
                        <Link
                          href="/"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
                        >
                          <Building2 className="h-4 w-4" /> Public homepage
                        </Link>
                      </div>
                      <div className="mt-1.5 border-t border-slate-100 pt-1.5">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <LogOut className="h-4 w-4" /> Log out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-navy-950 sm:inline-flex"
              >
                <LogIn className="h-4 w-4" /> Login
              </Link>
              <Link href="/customer/book" className="btn-accent btn-sm hidden sm:inline-flex sm:px-4 sm:py-2.5 sm:text-sm">
                Book a Parcel
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-soft transition hover:bg-slate-50 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                      <Icon className="h-4 w-4" />
                    </span>
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/services"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                  <Sparkles className="h-4 w-4" />
                </span>
                Services
              </Link>
              <div className="ml-11 space-y-1">
                {SERVICE_MENU.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-1.5 text-[13px] font-medium text-slate-500 transition hover:bg-slate-50 hover:text-navy-950"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/track"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                  <Search className="h-4 w-4" />
                </span>
                Track Parcel
              </Link>
              <Link
                href="/branches"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-navy-950"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                  <MapPinned className="h-4 w-4" />
                </span>
                Branches
              </Link>

              <div className="!mt-4 border-t border-slate-100 pt-4">
                {user ? (
                  <>
                    <Link
                      href={dashboardPathFor(user.role)}
                      className="btn-accent w-full"
                    >
                      <LayoutDashboard className="h-4 w-4" /> Go to dashboard
                    </Link>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <Link href="/profile" className="btn-outline">
                        <UserRound className="h-4 w-4" /> Profile
                      </Link>
                      <button onClick={handleLogout} className="btn-outline !text-red-600">
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/login" className="btn-outline">
                      <LogIn className="h-4 w-4" /> Login
                    </Link>
                    <Link href="/customer/book" className="btn-accent">
                      Book a Parcel
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
