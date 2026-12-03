import React from "react";
import Link from "next/link";
import { Truck, ShieldCheck, Banknote, Headphones } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Express Delivery",
    desc: "Fast & reliable delivery across Bangladesh",
    href: "/services#express",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    desc: "Your parcels are in safe hands",
    href: "/services#secure",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery",
    desc: "Pay after delivery",
    href: "/services#cod",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Always here to help",
    href: "/services#tracking",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden py-16 sm:py-20 bg-[#F8FAFC]">
      {/* Parachute + parcels illustration (like reference) */}
      <div aria-hidden className="pointer-events-none absolute -right-2 top-10 hidden w-[280px] lg:block xl:right-6">
        <svg viewBox="0 0 300 260" className="h-auto w-full opacity-90">
          <g opacity="0.25" fill="#94A3B8">
            <rect x="10" y="150" width="34" height="90" rx="3" />
            <rect x="48" y="170" width="26" height="70" rx="3" />
            <rect x="226" y="160" width="30" height="80" rx="3" />
            <rect x="260" y="145" width="26" height="95" rx="3" />
          </g>
          <g stroke="#64748B" strokeWidth="1.5">
            <line x1="110" y1="118" x2="128" y2="168" />
            <line x1="150" y1="122" x2="150" y2="168" />
            <line x1="190" y1="118" x2="172" y2="168" />
          </g>
          <path d="M70 118 A80 80 0 0 1 230 118 Z" fill="#F97316" />
          <path d="M70 118 A80 80 0 0 1 110 45 L110 118 Z" fill="#FFFFFF" opacity="0.85" />
          <path d="M110 45 L150 30 L150 118 Z" fill="#F97316" />
          <path d="M150 30 L190 45 L190 118 Z" fill="#FFFFFF" opacity="0.85" />
          <path d="M190 45 L230 118 L190 118 Z" fill="#F97316" />
          <g>
            <rect x="118" y="168" width="64" height="52" rx="4" fill="#E6C08D" />
            <polygon points="118,168 130,156 194,156 182,168" fill="#F2D7AC" />
            <polygon points="182,168 194,156 194,208 182,220" fill="#C89B6A" />
            <rect x="140" y="182" width="22" height="17" rx="3" fill="#F97316" />
            <text x="150" y="214" textAnchor="middle" fontSize="9" fontWeight="800" fill="#8A5A2B" fontFamily="Inter, Arial, sans-serif">ParcelPro</text>
          </g>
          <g>
            <rect x="60" y="222" width="52" height="30" rx="3" fill="#D9B88A" />
            <rect x="118" y="228" width="58" height="33" rx="3" fill="#E6C08D" />
            <rect x="92" y="206" width="46" height="26" rx="3" fill="#F2D7AC" />
          </g>
        </svg>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 text-[#F97316] font-semibold text-sm mb-2">
            <span className="w-8 h-[1.5px] bg-[#F97316]/60" />
            Our Services
            <span className="w-8 h-[1.5px] bg-[#F97316]/60" />
          </div>
          <h2 className="text-balance text-2xl font-extrabold leading-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
            Comprehensive Delivery Solutions
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            From documents to heavy packages, we deliver with care.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-slate-900/5 text-[#0F172A] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#0B172A]" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
