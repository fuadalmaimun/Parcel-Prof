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

          {/* Right Hero Scene — full-bleed courier + van + monument (like reference photo) */}
          <div className="lg:col-span-5 relative">
            <div className="relative lg:-mr-6 xl:-mr-10">
              {/* "Fast Delivery / Happy You!" hand-written tagline */}
              <p
                className="absolute right-5 top-2 z-20 -rotate-2 text-right font-extrabold italic leading-tight text-[#0B172A] drop-shadow-sm sm:text-3xl"
                style={{ fontFamily: "'Segoe Script','Brush Script MT',cursive" }}
              >
                Fast Delivery
                <br />
                <span className="text-[#EA580C]">Happy You!</span>
              </p>
              <div className="[mask-image:linear-gradient(to_right,transparent,black_18%)]">
                <svg
                  viewBox="0 0 640 560"
                  role="img"
                  aria-label="ParcelPro courier holding a parcel in front of a delivery van"
                  className="block h-auto w-full"
                >
                  <defs>
                    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6FC1EE" />
                      <stop offset="55%" stopColor="#CDEBFB" />
                      <stop offset="100%" stopColor="#EDF8FF" />
                    </linearGradient>
                    <linearGradient id="vanBody" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1E4E8C" />
                      <stop offset="100%" stopColor="#0F2F5C" />
                    </linearGradient>
                    <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EBC79A" />
                      <stop offset="100%" stopColor="#D9B17D" />
                    </linearGradient>
                    <linearGradient id="boxSide" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C89B6A" />
                      <stop offset="100%" stopColor="#A97B4C" />
                    </linearGradient>
                    <linearGradient id="polo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1B548F" />
                      <stop offset="100%" stopColor="#0F2E54" />
                    </linearGradient>
                  </defs>

                  {/* Sky + sun glow */}
                  <rect width="640" height="560" fill="url(#sky)" />
                  <circle cx="540" cy="60" r="90" fill="#FFFFFF" opacity="0.35" />
                  <circle cx="80" cy="40" r="60" fill="#FFFFFF" opacity="0.25" />

                  {/* Clouds */}
                  <g fill="#FFFFFF" opacity="0.92">
                    <ellipse cx="110" cy="85" rx="66" ry="21" />
                    <ellipse cx="155" cy="72" rx="42" ry="17" />
                    <ellipse cx="500" cy="110" rx="74" ry="21" />
                    <ellipse cx="545" cy="96" rx="44" ry="16" />
                    <ellipse cx="320" cy="55" rx="58" ry="16" opacity="0.7" />
                  </g>

                  {/* Smriti Soudho — 3 spires */}
                  <g fill="#7E97B0" opacity="0.6">
                    <polygon points="225,150 247,150 256,360 218,360" />
                    <polygon points="254,118 279,118 286,360 247,360" />
                    <polygon points="283,150 305,150 314,360 277,360" />
                  </g>
                  <rect x="192" y="356" width="160" height="11" rx="5" fill="#6E88A3" opacity="0.55" />

                  {/* Distant city + trees */}
                  <g fill="#A9C2D6" opacity="0.75">
                    <rect x="8" y="400" width="44" height="60" rx="3" />
                    <rect x="58" y="420" width="32" height="40" rx="3" />
                    <rect x="545" y="408" width="36" height="52" rx="3" />
                    <rect x="585" y="392" width="30" height="68" rx="3" />
                  </g>
                  <g fill="#7FB069">
                    <circle cx="120" cy="440" r="18" />
                    <circle cx="145" cy="448" r="12" />
                    <circle cx="345" cy="448" r="16" />
                    <circle cx="368" cy="452" r="11" />
                  </g>

                  {/* Ground + road */}
                  <rect x="0" y="458" width="640" height="102" fill="#D9EAF5" />
                  <rect x="0" y="458" width="640" height="14" fill="#B9D9A8" />
                  <rect x="0" y="486" width="640" height="6" fill="#F1C40F" opacity="0.8" />

                  {/* Delivery van */}
                  <g>
                    <rect x="330" y="310" width="280" height="148" rx="20" fill="url(#vanBody)" />
                    <path d="M330 355 a20 20 0 0 1 20-20 h165 v123 h-185 z" fill="#173E75" />
                    {/* cab windows */}
                    <path d="M515 322 h52 a14 14 0 0 1 14 14 v34 h-66 z" fill="#BDE0F5" />
                    <rect x="352" y="314" width="150" height="46" rx="8" fill="#BDE0F5" opacity="0.95" />
                    {/* mirror + headlight */}
                    <rect x="508" y="330" width="14" height="20" rx="4" fill="#0B172A" />
                    <rect x="598" y="400" width="22" height="22" rx="6" fill="#FDE047" />
                    <rect x="598" y="428" width="22" height="10" rx="4" fill="#64748B" />
                    {/* Van branding */}
                    <g transform="translate(366,382)">
                      <rect width="28" height="28" rx="7" fill="#F97316" />
                      <rect x="6" y="8" width="16" height="12" rx="2" fill="#FFFFFF" />
                      <rect x="10" y="4" width="8" height="5" rx="1" fill="#FFFFFF" />
                    </g>
                    <text x="402" y="404" fontSize="26" fontWeight="800" fill="#FFFFFF" fontFamily="Inter, Arial, sans-serif">
                      Parcel<tspan fill="#F9A24A">Pro</tspan>
                    </text>
                    <text x="352" y="428" fontSize="12" fill="#AAC9E8" fontFamily="Inter, Arial, sans-serif">
                      Nationwide Courier Service
                    </text>
                    <circle cx="398" cy="460" r="24" fill="#0B172A" />
                    <circle cx="398" cy="460" r="12" fill="#CBD5E1" />
                    <circle cx="540" cy="460" r="24" fill="#0B172A" />
                    <circle cx="540" cy="460" r="12" fill="#CBD5E1" />
                    <rect x="318" y="452" width="16" height="28" rx="4" fill="#F97316" />
                  </g>

                  {/* Courier */}
                  <g>
                    {/* legs + shoes */}
                    <rect x="118" y="456" width="28" height="64" rx="10" fill="#1E3A5F" />
                    <rect x="174" y="456" width="28" height="64" rx="10" fill="#1E3A5F" />
                    <ellipse cx="124" cy="528" rx="26" ry="11" fill="#0B172A" />
                    <ellipse cx="194" cy="528" rx="26" ry="11" fill="#0B172A" />
                    {/* torso — navy polo */}
                    <path d="M88 288 q72 -42 144 0 l16 172 h-176 z" fill="url(#polo)" />
                    {/* collar + placket + buttons */}
                    <path d="M138 262 l22 26 22-26 8 6-30 38-30-38 z" fill="#0B2F5E" />
                    <rect x="157" y="288" width="6" height="54" rx="3" fill="#0B2F5E" />
                    <circle cx="160" cy="302" r="3.5" fill="#E2E8F0" />
                    <circle cx="160" cy="318" r="3.5" fill="#E2E8F0" />
                    {/* polo chest logo */}
                    <g transform="translate(200,308)">
                      <rect width="26" height="26" rx="6" fill="#F97316" />
                      <rect x="5" y="8" width="16" height="11" rx="2" fill="#FFFFFF" />
                      <rect x="9" y="4" width="8" height="5" rx="1" fill="#FFFFFF" />
                    </g>
                    {/* neck + ears + face */}
                    <rect x="146" y="232" width="28" height="44" rx="11" fill="#9C6B4A" />
                    <ellipse cx="122" cy="206" rx="9" ry="14" fill="#B07A55" />
                    <ellipse cx="198" cy="206" rx="9" ry="14" fill="#B07A55" />
                    <ellipse cx="160" cy="206" rx="44" ry="50" fill="#B07A55" />
                    {/* beard */}
                    <path d="M122 218 q4 40 38 44 q34-4 38-44 q-4 22-14 28 q-10 6-24 6 q-14 0-24-6 q-10-6-14-28 z" fill="#3A2415" opacity="0.9" />
                    {/* eyes + brows + nose + smile */}
                    <g fill="#1F130C">
                      <ellipse cx="144" cy="202" rx="4.5" ry="6" />
                      <ellipse cx="176" cy="202" rx="4.5" ry="6" />
                    </g>
                    <circle cx="145.5" cy="200" r="1.6" fill="#FFFFFF" />
                    <circle cx="177.5" cy="200" r="1.6" fill="#FFFFFF" />
                    <path d="M134 190 q10 -5 20 -1" stroke="#3A2415" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    <path d="M166 189 q10 -4 20 1" stroke="#3A2415" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    <path d="M160 204 q-3 8 1 11" stroke="#8A5A3A" strokeWidth="3" fill="none" strokeLinecap="round" />
                    <path d="M146 232 q14 10 28 0 q-14 5-28 0 z" fill="#FFFFFF" />
                    <path d="M146 232 q14 10 28 0" stroke="#5F3A24" strokeWidth="3" fill="none" strokeLinecap="round" />
                    {/* cap dome + brim */}
                    <path d="M117 178 a45 38 0 0 1 86 0 l0 8 h-86 z" fill="#0B2F5E" />
                    <rect x="110" y="178" width="100" height="15" rx="7.5" fill="#0B2F5E" />
                    <rect x="110" y="180" width="100" height="5" rx="2.5" fill="#F97316" />
                    <circle cx="160" cy="158" r="7" fill="#F97316" />
                    <text x="160" y="162" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF" fontFamily="Inter, Arial, sans-serif">P</text>
                    {/* arms to box */}
                    <path d="M98 298 q-36 42 -28 100 l36 6 q6 -56 12 -92 z" fill="#123D6B" />
                    <path d="M222 298 q36 42 28 100 l-36 6 q-6 -56-12-92 z" fill="#123D6B" />
                    <ellipse cx="92" cy="408" rx="14" ry="15" fill="#B07A55" />
                    <ellipse cx="228" cy="408" rx="14" ry="15" fill="#B07A55" />
                    {/* ParcelPro box, held at waist */}
                    <g className="animate-float-slow">
                      <polygon points="64,396 252,396 252,502 64,502" fill="url(#boxFront)" />
                      <polygon points="64,396 88,372 276,372 252,396" fill="#F2D7AC" />
                      <polygon points="252,396 276,372 276,478 252,502" fill="url(#boxSide)" />
                      <polygon points="158,396 158,502" stroke="#B98A56" strokeWidth="4" />
                      <rect x="150" y="372" width="16" height="26" fill="#E2E8F0" opacity="0.9" />
                      <g transform="translate(139,420)">
                        <rect width="40" height="40" rx="10" fill="#F97316" />
                        <rect x="9" y="11" width="22" height="17" rx="3" fill="#FFFFFF" />
                        <rect x="14" y="5" width="12" height="8" rx="2" fill="#FFFFFF" />
                      </g>
                      <text x="158" y="492" textAnchor="middle" fontSize="18" fontWeight="800" fill="#8A5A2B" fontFamily="Inter, Arial, sans-serif">
                        ParcelPro
                      </text>
                    </g>
                  </g>

                  {/* Orange corner blob like reference */}
                  <path d="M548 560 q92 -12 92 -100 l0 100 z" fill="#F97316" opacity="0.9" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
