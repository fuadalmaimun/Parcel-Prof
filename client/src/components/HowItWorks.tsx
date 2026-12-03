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
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Simple Steps to Send Your Parcel
          </h2>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="text-center relative">
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 mb-4">
                  <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-[#F97316] text-white text-xs font-bold flex items-center justify-center shadow">
                    {item.step}
                  </span>
                  <Icon className="w-7 h-7 text-[#0B172A]" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Nationwide Coverage + Impact Card */}
        <div
          id="coverage"
          className="bg-[#F1F5F9] rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12"
        >
          <div className="lg:col-span-5 space-y-4">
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

          <div className="lg:col-span-7 lg:border-l lg:border-slate-300 lg:pl-8">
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
        <div className="rounded-3xl bg-gradient-to-r from-[#0B172A] via-[#152B4E] to-[#1E3A6E] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/10 items-center justify-center text-[#F97316]">
              <Send className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold">Ready to Send Your Parcel?</h3>
              <p className="text-sm text-slate-300 mt-1">
                Join thousands of happy customers and experience the best delivery service.
              </p>
            </div>
          </div>

          <Link
            href="/customer/book"
            className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-orange-500/30 transition-all shrink-0"
          >
            Book a Parcel
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}