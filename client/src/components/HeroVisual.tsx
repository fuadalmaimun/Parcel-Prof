"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Package,
  ArrowRight,
  Search,
  ShieldCheck,
  Banknote,
  Globe,
  Truck,
} from "lucide-react";

export default function HeroVisual() {
  return (
    <section className="relative bg-gradient-to-br from-[#0B172A] via-[#132544] to-[#1E3A6E] text-white pt-12 pb-28 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute -left-20 top-10 w-64 h-64 rounded-full bg-[#F97316]/20 blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-[#F97316]/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-medium text-slate-100">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#F97316] text-white">
                <MapPin className="w-3 h-3" />
              </span>
              Delivering Across Bangladesh
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight">
              Your Parcels. Our Priority.{" "}
              <span className="block text-[#F97316] mt-1">
                Delivered Beyond Boundaries.
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Experience smarter, faster and more reliable parcel delivery with ParcelPro across all 64 districts.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/customer/book"
                className="inline-flex items-center gap-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-orange-500/30 transition-all"
              >
                <Package className="w-5 h-5" />
                Book a Parcel
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#track-panel"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-full backdrop-blur-sm transition-all"
              >
                <Search className="w-4 h-4 text-[#F97316]" />
                Track Your Parcel
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 max-w-lg border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-7 h-7 text-[#F97316] shrink-0" />
                <span className="text-xs sm:text-sm font-medium leading-tight text-slate-200">
                  Secure <br /> Payments
                </span>
              </div>
              <div className="flex items-center gap-2.5 border-l border-white/15 pl-4">
                <Banknote className="w-7 h-7 text-[#F97316] shrink-0" />
                <span className="text-xs sm:text-sm font-medium leading-tight text-slate-200">
                  Cash on <br /> Delivery
                </span>
              </div>
              <div className="flex items-center gap-2.5 border-l border-white/15 pl-4">
                <Globe className="w-7 h-7 text-[#F97316] shrink-0" />
                <span className="text-xs sm:text-sm font-medium leading-tight text-slate-200">
                  Nationwide <br /> Coverage
                </span>
              </div>
            </div>
          </div>

          {/* Right Live Tracking Card + Tagline */}
          <div className="lg:col-span-5 relative">
            <div className="mb-4 text-right">
              <span className="inline-block italic font-extrabold text-xl sm:text-2xl text-white drop-shadow">
                Fast Delivery, <span className="text-[#F97316]">Happy You!</span>
              </span>
            </div>

            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white ring-1 ring-inset ring-white/15">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Live tracking
                </span>
                <span className="font-mono text-xs font-semibold text-orange-300">
                  PP100001
                </span>
              </div>

              <div className="mt-4 rounded-2xl bg-white p-4 text-slate-900 shadow-lg">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Current Status</p>
                    <h3 className="text-base font-bold text-[#0F172A] mt-0.5">
                      Out for Delivery — Dhanmondi Hub
                    </h3>
                  </div>
                  <div className="p-2.5 rounded-xl bg-orange-50 text-[#F97316]">
                    <Truck className="w-5 h-5" />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span>Dhaka → Chattogram</span>
                  <span className="font-semibold text-emerald-600">Est. Today, 5:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}