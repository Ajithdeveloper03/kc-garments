'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showNotice } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showNotice('Welcome to Kumaran Shirts! Subscribed for exclusive offers.');
    setEmail('');
  };

  return (
    <footer className="bg-[#181918] text-stone-300">
      {/* Trust Highlights Bar */}
      <div className="border-b border-white/10 bg-[#1f201e]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#f0c14b]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Free Pan-India Shipping</p>
              <p className="text-xs text-stone-400">On all orders above ₹1,499</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#f0c14b]">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Easy 7-Day Returns</p>
              <p className="text-xs text-stone-400">Hassle-free size exchanges &amp; refunds</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#f0c14b]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">100% Secure Checkout</p>
              <p className="text-xs text-stone-400">Razorpay UPI, Cards &amp; Cash on Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        {/* Brand Column */}
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0c14b] font-display text-sm font-bold text-[#131921]">
              KS
            </div>
            <div>
              <span className="block font-display text-lg font-bold text-white">
                Kumaran <span className="text-[#f0c14b]">Shirts</span>
              </span>
              <span className="block text-[9px] uppercase tracking-[0.22em] text-stone-400">
                by KC Garments
              </span>
            </div>
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-stone-400">
            Crafted in Tamil Nadu by KC Garments. We blend South Indian textile heritage with
            modern tailoring — bringing you breathable shirts, authentic veshtis, handloom
            thundus, and everyday essentials.
          </p>
          <div className="mt-5 space-y-2 text-xs text-stone-400">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#f0c14b]" />
              KC Garments, Textile Hub, Tiruchirappalli, TN
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-[#f0c14b]" />
              +91 98421 00456
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#f0c14b]" />
              care@kumaranshirts.in
            </p>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">
            Collections
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/mens" className="transition hover:text-[#f0c14b]">
                Men&apos;s Shirts
              </Link>
            </li>
            <li>
              <Link href="/womens" className="transition hover:text-[#f0c14b]">
                Women&apos;s Wear
              </Link>
            </li>
            <li>
              <Link href="/dhoti" className="transition hover:text-[#f0c14b]">
                Dhoti &amp; Veshti
              </Link>
            </li>
            <li>
              <Link href="/thundu" className="transition hover:text-[#f0c14b]">
                Handloom Towels
              </Link>
            </li>
            <li>
              <Link href="/combo" className="transition hover:text-[#f0c14b]">
                Combo Offers
              </Link>
            </li>
            <li>
              <Link href="/accessories" className="transition hover:text-[#f0c14b]">
                Accessories
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">
            Customer Care
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/account" className="transition hover:text-[#f0c14b]">
                My Account &amp; Orders
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition hover:text-[#f0c14b]">
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="transition hover:text-[#f0c14b]">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="transition hover:text-[#f0c14b]">
                Checkout &amp; Payment
              </Link>
            </li>
            <li>
              <Link href="/search" className="transition hover:text-[#f0c14b]">
                Search All Products
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">
            Stay in the Loop
          </h4>
          <p className="text-xs leading-relaxed text-stone-400">
            Join the Kumaran Shirts circle for festive Pongal &amp; Diwali edits, early access
            to combo deals, and member-only savings.
          </p>
          <form onSubmit={handleSubscribe} className="mt-4 flex overflow-hidden rounded-md border border-white/15 bg-white/5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-transparent px-3 py-2.5 text-xs text-white placeholder:text-stone-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex shrink-0 items-center justify-center bg-[#f0c14b] px-3.5 text-[#131921] transition hover:bg-[#e5b33a]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          <div className="mt-5 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-wider text-stone-400">
            <span className="rounded border border-white/10 px-2 py-1">UPI</span>
            <span className="rounded border border-white/10 px-2 py-1">Razorpay</span>
            <span className="rounded border border-white/10 px-2 py-1">Visa / RuPay</span>
            <span className="rounded border border-white/10 px-2 py-1">COD</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} KC Garments — Kumaran Shirts. All rights reserved.</p>
          <p>Crafted with pride in Tamil Nadu, India.</p>
        </div>
      </div>
    </footer>
  );
}
