"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Banknote, MapPin, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  { icon: ShieldCheck, label: "Secure", detail: "parcel handling" },
  { icon: Banknote, label: "Cash on", detail: "delivery" },
  { icon: MapPin, label: "Nationwide", detail: "coverage" },
];

export default function HeroVisual() {
  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#071A35] pt-24 text-white sm:min-h-[720px] lg:min-h-[700px]">
      <Image
        src="/images/banner.png"
        alt="ParcelPro courier delivering a parcel"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[62%_center] sm:object-center"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,24,53,.98)_0%,rgba(6,39,91,.92)_45%,rgba(6,39,91,.52)_100%)] sm:bg-[linear-gradient(90deg,rgba(5,24,53,.98)_0%,rgba(6,39,91,.9)_42%,rgba(6,39,91,.18)_100%)]" />
      <div aria-hidden className="hero-dots absolute inset-0 -z-10 opacity-30" />
      <div className="mx-auto flex min-h-[590px] max-w-7xl items-center px-5 pb-24 pt-10 sm:min-h-[620px] sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold shadow-lg shadow-black/10 backdrop-blur sm:mb-7 sm:gap-3 sm:px-5 sm:py-2.5 sm:text-sm">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white"><Truck className="h-4 w-4" /></span>
            <span>Delivering across Bangladesh</span>
          </div>
          <h1 className="max-w-[13ch] text-balance text-[clamp(2.45rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-tight">
            Your parcels, <span className="text-orange-400">our priority.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:mt-6 sm:text-lg lg:text-xl">
            Smarter, faster and more reliable delivery for every parcel, from pickup to your customer’s door.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">
            <Link href="/customer/book" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-[#EA580C] sm:text-base">
              Book a Parcel <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/track" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20 sm:text-base">
              Track a Parcel
            </Link>
          </div>
          <div className="mt-9 grid max-w-xl grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/15 bg-[#071A35]/45 px-2 py-4 backdrop-blur-md sm:mt-11 sm:px-4">
            {benefits.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="flex min-w-0 items-center justify-center gap-2 px-1.5 sm:gap-3 sm:px-3">
                <Icon className="h-5 w-5 shrink-0 text-orange-400 sm:h-6 sm:w-6" />
                <span className="min-w-0 text-[10px] font-semibold leading-tight sm:text-xs"><span className="block text-white">{label}</span><span className="mt-0.5 block text-slate-300">{detail}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-1 left-0 h-10 w-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 [clip-path:polygon(0_45%,18%_12%,39%_58%,66%_80%,84%_58%,100%_15%,100%_100%,0_100%)] sm:h-14" />
    </section>
  );
}
