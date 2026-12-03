import React from "react";
import Link from "next/link";
import {
  Laptop,
  Package,
  Truck,
  CheckCircle2,
  Building2,
  MapPin,
  Smile,
  Star,
  ArrowRight,
  Send,
} from "lucide-react";

const steps = [
  {
    step: "1",
    icon: Laptop,
    title: "Book Your Parcel",
    desc: "Fill up the booking form",
  },
  {
    step: "2",
    icon: Package,
    title: "We Pick It Up",
    desc: "Our team collects your parcel",
  },
  {
    step: "3",
    icon: Truck,
    title: "Track in Real-Time",
    desc: "Follow your parcel journey",
  },
  {
    step: "4",
    icon: CheckCircle2,
    title: "Get It Delivered",
    desc: "Safe and on time",
  },
];

const stats = [
  { icon: Building2, value: "10+", label: "Branches" },
  { icon: MapPin, value: "8", label: "Divisions" },
  { icon: Smile, value: "100K+", label: "Happy Customers" },
  { icon: Star, value: "4.8/5", label: "Customer Rating" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 text-[#F97316] font-semibold text-sm mb-2">
            <span className="w-8 h-[1.5px] bg-[#F97316]/60" />
            How It Works
            <span className="w-8 h-[1.5px] bg-[#F97316]/60" />
          </div>
          <h2 className="text-balance text-2xl font-extrabold leading-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
            Simple Steps to Send Your Parcel
          </h2>
        </div>

        {/* 4 Steps */}
        <div className="relative mb-12 grid grid-cols-1 gap-6 sm:mb-16 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {steps.map((item) => {
            const Icon = item.icon;
            const isLast = item.step === "4";
            return (
              <div key={item.step} className="text-center relative">
                <div className="relative inline-flex items-center justify-center w-16 h-16 mb-4">
                  <span className="absolute -top-1.5 -left-1.5 z-10 w-7 h-7 rounded-full bg-[#F97316] text-white text-sm font-bold flex items-center justify-center shadow">
                    {item.step}
                  </span>
                  {isLast ? (
                    <span className="flex w-16 h-16 items-center justify-center rounded-full bg-[#0B172A]">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </span>
                  ) : (
                    <Icon className="w-11 h-11 text-[#0B172A]" />
                  )}
                </div>
                <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{item.desc}</p>
              </div>
            );
          })}
          <ArrowRight className="hidden lg:block absolute left-[calc(25%-10px)] top-6 h-5 w-5 text-slate-400" />
          <ArrowRight className="hidden lg:block absolute left-[calc(50%-10px)] top-6 h-5 w-5 text-slate-400" />
          <ArrowRight className="hidden lg:block absolute left-[calc(75%-10px)] top-6 h-5 w-5 text-slate-400" />
        </div>

        {/* Nationwide Coverage + Impact Card */}
        <div
          id="coverage"
          className="mb-10 grid grid-cols-1 items-center gap-6 rounded-3xl bg-[#F1F5F9] p-5 sm:mb-12 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:p-10"
        >
          {/* Bangladesh map with delivery pins (like reference) */}
          <div className="relative mx-auto w-full max-w-[220px] lg:col-span-3">
            <svg viewBox="0 0 200 230" className="h-auto w-full" role="img" aria-label="Bangladesh coverage map">
              <path
                d="M70 12 L92 8 L110 20 L132 18 L150 34 L162 55 L158 78 L168 100 L160 124 L150 146 L132 152 L118 172 L100 178 L82 170 L68 178 L52 162 L38 150 L44 128 L30 110 L40 88 L32 66 L48 48 L58 30 Z"
                fill="#0B2F5E"
                stroke="#F97316"
                strokeWidth="2"
              />
              <g fill="#F97316">
                <circle cx="95" cy="45" r="5" stroke="#fff" strokeWidth="1.5" />
                <circle cx="120" cy="70" r="5" stroke="#fff" strokeWidth="1.5" />
                <circle cx="80" cy="95" r="5" stroke="#fff" strokeWidth="1.5" />
                <circle cx="115" cy="105" r="5" stroke="#fff" strokeWidth="1.5" />
                <circle cx="90" cy="135" r="5" stroke="#fff" strokeWidth="1.5" />
                <circle cx="65" cy="65" r="4" stroke="#fff" strokeWidth="1.5" />
              </g>
            </svg>
            <MapPin className="absolute left-[42%] top-[18%] h-5 w-5 fill-[#F97316] text-white" />
            <MapPin className="absolute left-[58%] top-[32%] h-5 w-5 fill-[#F97316] text-white" />
            <MapPin className="absolute left-[38%] top-[42%] h-5 w-5 fill-[#F97316] text-white" />
            <MapPin className="absolute left-[55%] top-[48%] h-5 w-5 fill-[#F97316] text-white" />
            <MapPin className="absolute left-[44%] top-[60%] h-5 w-5 fill-[#F97316] text-white" />
          </div>
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
              Nationwide Coverage
            </h3>
            <p className="text-sm sm:text-base text-slate-600">
              We deliver across all <strong className="text-slate-900">8 divisions</strong> and{" "}
              <strong className="text-slate-900">64 districts</strong> of Bangladesh.
            </p>
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 bg-[#0B172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              View Coverage
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-slate-300 lg:pl-8">
            <h4 className="text-lg font-bold text-[#0F172A] mb-6 text-center lg:text-left">
              Our Impact in Numbers
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="space-y-1.5">
                    <Icon className="w-6 h-6 mx-auto text-[#0B172A]" />
                    <div className="text-2xl font-extrabold text-[#0F172A]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="relative flex flex-col items-stretch justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B172A] via-[#152B4E] to-[#1E3A6E] p-5 text-white shadow-xl sm:gap-6 sm:p-8 md:flex-row md:items-center lg:p-10">
          <div className="relative z-10 flex items-center justify-center gap-4 text-center md:justify-start md:text-left">
            <div className="hidden sm:flex w-12 h-12 rotate-12 items-center justify-center text-[#F97316]">
              <Send className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-balance text-xl font-extrabold sm:text-2xl">Ready to Send Your Parcel?</h3>
              <p className="text-sm text-slate-300 mt-1">
                Join thousands of happy customers and experience the best delivery service.
              </p>
            </div>
          </div>

          <Link
            href="/customer/book"
            className="relative z-10 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all hover:bg-[#EA580C]"
          >
            Book a Parcel
            <ArrowRight className="w-4 h-4" />
          </Link>
          <svg aria-hidden viewBox="0 0 120 90" className="pointer-events-none absolute -bottom-3 right-6 hidden h-24 w-32 rotate-[-8deg] opacity-90 sm:block">
            <polygon points="10,30 110,30 110,80 10,80" fill="#E6C08D" />
            <polygon points="10,30 26,14 126,14 110,30" fill="#F2D7AC" />
            <polygon points="110,30 126,14 126,64 110,80" fill="#C89B6A" />
            <rect x="48" y="36" width="24" height="19" rx="4" fill="#F97316" />
            <text x="60" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#8A5A2B" fontFamily="Inter, Arial, sans-serif">ParcelPro</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
