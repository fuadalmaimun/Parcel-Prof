'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calculator,
  ChevronDown,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Radar,
  Search,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useUserBranch } from '@/hooks/useUserBranch';

type Role = 'customer' | 'operator' | 'admin';

interface NavItem {
  label: string;
  href: string;
  icon: typeof Package;
  exact?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const EXPLORE: NavSection = {
  title: 'Explore',
  items: [
    { label: 'Track parcel', href: '/track', icon: Radar },
    { label: 'Fee calculator', href: '/fee', icon: Calculator },
    { label: 'Branches', href: '/branches', icon: Building2 },
  ],
};

const NAV_BY_ROLE: Record<Role, NavSection[]> = {
  admin: [
    {
      title: 'Operations',
      items: [
        { label: 'Overview', href: '/admin', icon: LayoutDashboard, exact: true },
        { label: 'All parcels', href: '/admin/parcels', icon: Package },
        { label: 'Payments', href: '/admin/payments', icon: CreditCard },
      ],
    },
    {
      title: 'Network',
      items: [
        { label: 'Branches', href: '/admin/branches', icon: Building2 },
        { label: 'Users & staff', href: '/admin/users', icon: Users },
      ],
    },
    EXPLORE,
  ],
  operator: [
    {
      title: 'Branch desk',
      items: [
        { label: 'Overview', href: '/operator', icon: LayoutDashboard, exact: true },
        { label: 'Branch parcels', href: '/operator/parcels', icon: Package },
      ],
    },
    EXPLORE,
  ],
  customer: [
    {
      title: 'My account',
      items: [
        { label: 'My parcels', href: '/customer/parcels', icon: Package },
        { label: 'Book a parcel', href: '/customer/book', icon: Plus },
        { label: 'My payments', href: '/customer/payments', icon: CreditCard },
      ],
    },
    EXPLORE,
  ],
};

const ROLE_LABEL: Record<Role, string> = {
  admin: 'Administrator',
  operator: 'Branch operator',
  customer: 'Customer',
};

function initialsOf(name: string) {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'PP'
  );
}

function matches(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export default function DashboardShell({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const sections = NAV_BY_ROLE[role];
  const allItems = sections.flatMap((section) => section.items);
  const current =
    [...allItems]
      .sort((a, b) => b.href.length - a.href.length)
      .find((item) => matches(pathname, item)) ?? allItems[0];

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const displayName = user?.name ?? 'Loading…';
  const branch = useUserBranch(user);

  const navContent = (isCollapsed: boolean) => (
    <>
      <nav className="thin-scrollbar flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {sections.map((section) => (
          <div key={section.title}>
            {!isCollapsed ? (
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                {section.title}
              </p>
            ) : (
              <div className="mx-auto mb-2 h-px w-8 bg-white/10" />
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = matches(pathname, item);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={isCollapsed ? item.label : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                      active
                        ? 'bg-white/10 text-white shadow-inner'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    } ${isCollapsed ? 'justify-center px-0' : ''}`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-accent-500" />
                    )}
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition ${
                        active ? 'text-brand-300' : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/profile"
          title={isCollapsed ? 'My profile' : undefined}
          className={`flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/5 ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-xs font-bold text-white ring-2 ring-white/10">
            {initialsOf(displayName)}
          </span>
          {!isCollapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-white">
                {displayName}
              </span>
              <span className="block truncate text-[11px] text-slate-500">
                {branch ? `${branch.name}` : ROLE_LABEL[role]}
              </span>
            </span>
          )}
        </Link>
        {!isCollapsed && (
          <div className="mt-1 grid grid-cols-2 gap-1">
            <Link
              href="/"
              className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold text-slate-400 transition hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden flex-col bg-navy-950 shadow-sidebar transition-[width] duration-300 lg:flex ${
          collapsed ? 'w-[84px]' : 'w-72'
        }`}
      >
        <div
          className={`flex h-20 items-center gap-3 border-b border-white/10 ${
            collapsed ? 'justify-center px-2' : 'px-5'
          }`}
        >
          <Link href={`/${role}`} className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/15">
              <Package className="h-5 w-5 text-white" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy-950 bg-accent-500" />
            </span>
            {!collapsed && (
              <span>
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  Parcel<span className="text-brand-300">Pro</span>
                </span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  {ROLE_LABEL[role]}
                </span>
              </span>
            )}
          </Link>
        </div>

        {navContent(collapsed)}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full w-[288px] max-w-[85vw] flex-col bg-navy-950 shadow-2xl"
            >
              <div className="flex h-20 items-center justify-between px-5">
                <Link href={`/${role}`} className="flex items-center gap-3">
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/15">
                    <Package className="h-5 w-5 text-white" />
                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy-950 bg-accent-500" />
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold tracking-tight text-white">
                      Parcel<span className="text-brand-300">Pro</span>
                    </span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                      {ROLE_LABEL[role]}
                    </span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {navContent(false)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div
        className={`flex min-h-screen flex-col transition-[padding] duration-300 ${
          collapsed ? 'lg:pl-[84px]' : 'lg:pl-72'
        }`}
      >
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-2 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-soft transition hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((value) => !value)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden rounded-xl border border-slate-200 bg-white p-2 text-slate-500 shadow-soft transition hover:bg-slate-50 hover:text-navy-950 lg:inline-flex"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </button>

            <div className="min-w-0 px-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                {ROLE_LABEL[role]} workspace
              </p>
              <h1 className="truncate text-sm font-bold text-navy-950">
                {current?.label ?? 'Dashboard'}
              </h1>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {role === 'customer' ? (
                <Link
                  href="/customer/book"
                  className="btn-primary btn-sm hidden sm:inline-flex"
                >
                  <Plus className="h-3.5 w-3.5" /> New parcel
                </Link>
              ) : (
                <Link href="/track" className="btn-outline btn-sm hidden sm:inline-flex">
                  <Search className="h-3.5 w-3.5" /> Track parcel
                </Link>
              )}

              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-2 shadow-soft transition hover:border-slate-300"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-navy-900 text-xs font-bold text-white">
                    {initialsOf(displayName)}
                  </span>
                  <span className="hidden max-w-[120px] truncate text-xs font-semibold text-navy-950 md:block">
                    {displayName}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                      menuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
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
                          {displayName}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {user?.email ?? 'Loading account…'}
                        </p>
                        <span className="mt-1.5 inline-flex rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">
                          {ROLE_LABEL[role]}
                        </span>
                      </div>
                      <div className="mt-1.5 space-y-0.5">
                        <Link
                          href={`/${role}`}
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
                          <ExternalLink className="h-4 w-4" /> Public site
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
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200/70 px-4 py-4 text-xs text-slate-400 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <span>
              ParcelPro · {ROLE_LABEL[role]} workspace
            </span>
            <span className="inline-flex items-center gap-4">
              <Link href="/track" className="transition hover:text-brand-600">
                Track a parcel
              </Link>
              <Link href="/fee" className="transition hover:text-brand-600">
                Delivery pricing
              </Link>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
