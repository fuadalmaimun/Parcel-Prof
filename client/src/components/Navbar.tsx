"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Package,
  UserRound,
  X,
} from "lucide-react";
import { dashboardPathFor, useAuth } from "@/context/AuthContext";
import { UserAvatar } from "@/components/ui";

const SERVICE_MENU = [
  {
    label: "Express Delivery",
    href: "/services#express",
    text: "Fast nationwide delivery",
  },
  {
    label: "Safe & Secure",
    href: "/services#secure",
    text: "Protected parcels & payments",
  },
  { label: "Cash on Delivery", href: "/services#cod", text: "Pay at the door" },
  {
    label: "Live Tracking",
    href: "/services#tracking",
    text: "Follow every step",
  },
];

const MOBILE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/fee" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Track Parcel", href: "/track" },
  { label: "Branches", href: "/branches" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!profileOpen) return;
    const onClick = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [profileOpen]);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    router.push("/");
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 -mb-[84px] w-full bg-transparent px-3 pt-0 text-white sm:-mb-[92px] sm:px-4 sm:pt-1">
      <div className="relative mx-auto flex h-[68px] max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#0B172A]/95 px-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:h-[76px] sm:px-6 lg:px-8">
        {/* লোগো */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="rounded-lg bg-[#F97316] p-2 text-white shadow-md shadow-orange-500/20 transition-transform group-hover:scale-105">
            <Package className="h-6 w-6" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Parcel<span className="text-[#F97316]">Pro</span>
          </span>
        </Link>

        {/* ডেস্কটপ মেনু লিঙ্কস */}
        <nav className="hidden items-center gap-5 text-sm font-medium lg:flex xl:gap-7">
          <Link
            href="/"
            className={`py-1 font-semibold ${isActive("/") ? "border-b-2 border-[#F97316] text-[#F97316]" : "text-slate-300 hover:text-white"}`}
          >
            Home
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className={`flex items-center gap-1 py-2 transition-colors ${pathname.startsWith("/services") ? "text-[#F97316]" : "text-slate-300 hover:text-white"}`}
            >
              Services <ChevronDown className="h-4 w-4" />
            </Link>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-60 pt-2"
                >
                  <div className="rounded-xl border border-slate-800 bg-slate-900 py-2 shadow-xl">
                    {SERVICE_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-2 hover:bg-slate-800"
                      >
                        <span className="block text-sm font-semibold text-white">
                          {item.label}
                        </span>
                        <span className="block text-xs text-slate-400">
                          {item.text}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link
            href="/fee"
            className={`transition-colors ${isActive("/fee") ? "text-[#F97316]" : "text-slate-300 hover:text-white"}`}
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${isActive("/about") ? "text-[#F97316]" : "text-slate-300 hover:text-white"}`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`transition-colors ${isActive("/contact") ? "text-[#F97316]" : "text-slate-300 hover:text-white"}`}
          >
            Contact
          </Link>
        </nav>

        {/* অথেনটিকেশন এবং অ্যাকশন বাটন */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          {user ? (
            <>
              <Link
                href={dashboardPathFor(user.role)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors hover:text-white"
              >
                <LayoutDashboard className="h-4 w-4 text-slate-400" />
                Dashboard
              </Link>
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 p-1 pr-2.5 transition hover:border-slate-600"
                >
                  <UserAvatar name={user.name} photo={user.photo} size="sm" />
                  <span className="max-w-[110px] truncate text-xs font-semibold text-white">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform ${profileOpen ? "rotate-180" : ""}`}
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
                      className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-2 shadow-xl"
                    >
                      <div className="rounded-xl bg-slate-800 px-3 py-2.5">
                        <p className="truncate text-sm font-bold text-white">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                          {user.email}
                        </p>
                        <span className="mt-1.5 inline-flex rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-300">
                          {user.role}
                        </span>
                      </div>
                      <div className="mt-1.5 space-y-0.5">
                        <Link
                          href={dashboardPathFor(user.role)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                          <LayoutDashboard className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link
                          href="/profile"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                          <UserRound className="h-4 w-4" /> My profile
                        </Link>
                      </div>
                      <div className="mt-1.5 border-t border-slate-800 pt-1.5">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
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
                className="flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-white"
              >
                <LogIn className="h-4 w-4 text-slate-400" />
                Login
              </Link>
              <Link
                href="/customer/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:bg-[#EA580C]"
              >
                Book a Parcel
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        {/* মোবাইল মেনু টগল বাটন */}
        <button
          onClick={() => setMobileOpen((open) => !open)}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* মোবাইল ড্রপডাউন মেনু */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 right-0 top-[calc(100%+0.5rem)] mx-auto max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0B172A]/[.98] shadow-2xl shadow-black/30 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 pb-5 pt-3 sm:px-6">
              {MOBILE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive(link.href) ? "text-[#F97316]" : "text-slate-300"}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="ml-3 space-y-1 border-l border-slate-800 pl-3">
                {SERVICE_MENU.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-1.5 text-[13px] text-slate-400"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3 border-t border-slate-800 pt-4">
                {user ? (
                  <>
                    <Link
                      href={dashboardPathFor(user.role)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] py-2.5 text-sm font-semibold text-white"
                    >
                      <LayoutDashboard className="h-4 w-4" /> Go to dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="rounded-full border border-slate-700 py-2.5 text-sm font-semibold text-red-400"
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="rounded-full border border-slate-700 py-2.5 text-center text-sm font-medium text-white"
                    >
                      Login
                    </Link>
                    <Link
                      href="/customer/book"
                      className="rounded-full bg-[#F97316] py-2.5 text-center text-sm font-semibold text-white"
                    >
                      Book a Parcel
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
