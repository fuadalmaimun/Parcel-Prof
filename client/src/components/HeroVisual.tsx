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

          {/* Right Hero Scene — courier + van + monument, like reference */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/20">
              {/* "Fast Delivery / Happy You!" hand-written tagline */}
              <p
                className="absolute right-4 top-3 z-20 -rotate-2 text-right font-extrabold italic leading-tight text-[#0B172A] drop-shadow-sm sm:text-2xl"
                style={{ fontFamily: "'Segoe Script','Brush Script MT',cursive" }}
              >
                Fast Delivery
                <br />
                <span className="text-[#EA580C]">Happy You!</span>
              </p>
              <svg
                viewBox="0 0 600 520"
                role="img"
                aria-label="ParcelPro courier holding a parcel in front of a delivery van"
                className="block h-auto w-full"
              >
                <defs>
                  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7EC8F2" />
                    <stop offset="55%" stopColor="#CDEBFB" />
                    <stop offset="100%" stopColor="#EDF8FF" />
                  </linearGradient>
                  <linearGradient id="vanBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E4E8C" />
                    <stop offset="100%" stopColor="#0F2F5C" />
                  </linearGradient>
                  <linearGradient id="boxSide" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C89B6A" />
                    <stop offset="100%" stopColor="#A97B4C" />
                  </linearGradient>
                </defs>

                {/* Sky + clouds */}
                <rect width="600" height="520" fill="url(#sky)" />
                <g fill="#FFFFFF" opacity="0.9">
                  <ellipse cx="110" cy="70" rx="62" ry="20" />
                  <ellipse cx="150" cy="60" rx="40" ry="16" />
                  <ellipse cx="480" cy="90" rx="70" ry="20" />
                  <ellipse cx="520" cy="78" rx="42" ry="15" />
                  <ellipse cx="300" cy="45" rx="55" ry="15" opacity="0.7" />
                </g>

                {/* National Martyrs' Monument silhouette */}
                <g fill="#8FA6BC" opacity="0.55">
                  <polygon points="235,120 255,120 262,330 228,330" />
                  <polygon points="262,95 285,95 292,330 255,330" />
                  <polygon points="292,120 312,120 320,330 285,330" />
                </g>
                <rect x="200" y="326" width="150" height="10" rx="4" fill="#7C93AD" opacity="0.5" />

                {/* Ground + city hint */}
                <rect x="0" y="430" width="600" height="90" fill="#D9EAF5" />
                <g fill="#B9CBD9" opacity="0.8">
                  <rect x="20" y="380" width="42" height="55" rx="3" />
                  <rect x="66" y="398" width="30" height="37" rx="3" />
                  <rect x="520" y="392" width="34" height="43" rx="3" />
                  <rect x="558" y="378" width="28" height="57" rx="3" />
                </g>

                {/* Delivery van */}
                <g>
                  <rect x="330" y="280" width="240" height="150" rx="18" fill="url(#vanBody)" />
                  <path d="M330 320 a18 18 0 0 1 18-18 h150 v128 h-168 z" fill="#173E75" />
                  <rect x="352" y="282" width="150" height="44" rx="8" fill="#BDE0F5" opacity="0.95" />
                  <rect x="512" y="286" width="44" height="40" rx="7" fill="#BDE0F5" opacity="0.9" />
                  {/* Van branding */}
                  <g transform="translate(372,352)">
                    <rect width="26" height="26" rx="6" fill="#F97316" />
                    <rect x="6" y="8" width="14" height="11" rx="2" fill="#FFFFFF" />
                    <rect x="10" y="4" width="6" height="5" rx="1" fill="#FFFFFF" />
                  </g>
                  <text x="406" y="372" fontSize="24" fontWeight="800" fill="#FFFFFF" fontFamily="Inter, Arial, sans-serif">
                    Parcel<tspan fill="#F9A24A">Pro</tspan>
                  </text>
                  <text x="354" y="398" fontSize="12" fill="#AAC9E8" fontFamily="Inter, Arial, sans-serif">
                    Nationwide Courier Service
                  </text>
                  <circle cx="390" cy="432" r="22" fill="#0B172A" />
                  <circle cx="390" cy="432" r="11" fill="#94A3B8" />
                  <circle cx="516" cy="432" r="22" fill="#0B172A" />
                  <circle cx="516" cy="432" r="11" fill="#94A3B8" />
                  <rect x="320" y="424" width="16" height="26" rx="4" fill="#F97316" />
                </g>

                {/* Courier with parcel */}
                <g>
                  {/* legs / shoes */}
                  <rect x="120" y="428" width="26" height="62" rx="9" fill="#1E3A5F" />
                  <rect x="172" y="428" width="26" height="62" rx="9" fill="#1E3A5F" />
                  <ellipse cx="126" cy="496" rx="24" ry="10" fill="#0B172A" />
                  <ellipse cx="192" cy="496" rx="24" ry="10" fill="#0B172A" />
                  {/* torso — navy polo */}
                  <path d="M95 260 q64 -38 128 0 l14 170 h-156 z" fill="#14406F" />
                  <path d="M95 260 q64 -38 128 0 l4 55 h-136 z" fill="#1B548F" />
                  {/* polo logo */}
                  <g transform="translate(196,286)">
                    <rect width="24" height="24" rx="5" fill="#F97316" />
                    <rect x="5" y="7" width="14" height="11" rx="2" fill="#FFFFFF" />
                    <rect x="9" y="3" width="6" height="5" rx="1" fill="#FFFFFF" />
                  </g>
                  {/* neck + face */}
                  <rect x="146" y="210" width="26" height="42" rx="10" fill="#9C6B4A" />
                  <ellipse cx="159" cy="186" rx="42" ry="48" fill="#B07A55" />
                  {/* smile */}
                  <path d="M138 204 q21 16 42 0" stroke="#5F3A24" strokeWidth="4" fill="none" strokeLinecap="round" />
                  {/* cap */}
                  <path d="M118 164 a44 36 0 0 1 82 0 l0 6 h-82 z" fill="#0B2F5E" />
                  <rect x="112" y="164" width="94" height="14" rx="7" fill="#0B2F5E" />
                  <rect x="112" y="166" width="94" height="5" rx="2" fill="#F97316" />
                  {/* cap logo dot */}
                  <circle cx="159" cy="150" r="6" fill="#F97316" />
                  {/* arms */}
                  <path d="M102 270 q-34 40 -26 92 l34 6 q6 -52 10 -86 z" fill="#14406F" />
                  <path d="M216 270 q34 40 26 92 l-34 6 q-6 -52 -10 -86 z" fill="#14406F" />
                  {/* hands */}
                  <circle cx="90" cy="372" r="13" fill="#B07A55" />
                  <circle cx="228" cy="372" r="13" fill="#B07A55" />
                  {/* ParcelPro box */}
                  <g>
                    <polygon points="70,368 248,368 248,470 70,470" fill="#E6C08D" />
                    <polygon points="70,368 92,346 270,346 248,368" fill="#F2D7AC" />
                    <polygon points="248,368 270,346 270,448 248,470" fill="url(#boxSide)" />
                    <polygon points="146,368 146,470" stroke="#B98A56" strokeWidth="3" />
                    <g transform="translate(140,398)">
                      <rect width="38" height="38" rx="9" fill="#F97316" />
                      <rect x="9" y="11" width="20" height="16" rx="3" fill="#FFFFFF" />
                      <rect x="14" y="5" width="10" height="7" rx="2" fill="#FFFFFF" />
                    </g>
                    <text x="158" y="462" textAnchor="middle" fontSize="17" fontWeight="800" fill="#8A5A2B" fontFamily="Inter, Arial, sans-serif">
                      ParcelPro
                    </text>
                  </g>
                </g>

                {/* Orange corner blob like reference */}
                <path d="M520 520 q80 -10 80 -90 l0 90 z" fill="#F97316" opacity="0.9" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}