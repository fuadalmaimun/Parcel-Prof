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
    <section id="services" className="py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 text-[#F97316] font-semibold text-sm mb-2">
            <span className="w-8 h-[1.5px] bg-[#F97316]/60" />
            Our Services
            <span className="w-8 h-[1.5px] bg-[#F97316]/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Comprehensive Delivery Solutions
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            From documents to heavy packages, we deliver with care.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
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