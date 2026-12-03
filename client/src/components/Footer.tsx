"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Facebook, Linkedin, Package, Send, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="footer" className="bg-[#081221] text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="bg-[#F97316] p-2 rounded-lg text-white">
                <Package className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Parcel<span className="text-[#F97316]">Pro</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400">
              Smart Delivery. Better Tomorrow.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition hover:border-[#F97316] hover:text-white">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition hover:border-[#F97316] hover:text-white">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition hover:border-[#F97316] hover:text-white">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition hover:border-[#F97316] hover:text-white">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/fee" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm">Our Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><Link href="/services#express" className="hover:text-white">Express Delivery</Link></li>
              <li><Link href="/services#cod" className="hover:text-white">Cash on Delivery</Link></li>
              <li><Link href="/track" className="hover:text-white">Track Parcel</Link></li>
              <li><Link href="/branches" className="hover:text-white">Coverage</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm">Support</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><Link href="/contact" className="hover:text-white">Help Center</Link></li>
              <li><Link href="/contact#faqs" className="hover:text-white">FAQs</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm">Subscribe for Updates</h4>
            <p className="text-xs text-slate-400">
              Get the latest updates and offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-l-lg bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-[#F97316] hover:bg-[#EA580C] text-white p-2.5 rounded-r-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400">Thanks for subscribing!</p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 ParcelPro. All rights reserved.</p>
          <p>
            Made with <span className="text-red-500">♥</span> in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}