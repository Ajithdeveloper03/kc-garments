'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, ShieldCheck, Truck, RefreshCw, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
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
              <p className="text-sm font-semibold text-white">Free Delivery</p>
              <p className="text-xs text-stone-400">On orders above ₹1,499</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#f0c14b]">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Easy 7-Day Return</p>
              <p className="text-xs text-stone-400">Easy size change and refund</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#f0c14b]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Safe Payment</p>
              <p className="text-xs text-stone-400">UPI, Cards &amp; Cash on Delivery</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-white/10 bg-[#151614] px-4 py-3 text-center">
        <span className="mr-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f0c14b]">
          Serving South India
        </span>
        <span className="text-xs font-medium text-stone-200">
          Tamil Nadu <span className="px-1.5 text-[#f0c14b]">•</span> Kerala
          <span className="px-1.5 text-[#f0c14b]">•</span> Andhra Pradesh
          <span className="px-1.5 text-[#f0c14b]">•</span> Karnataka
        </span>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        {/* Brand Column */}
        <div>
          <Link href="/" className="inline-flex items-center">
            <img
              src="/kc-garments/hero/logo.png"
              alt="KC Garments"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-stone-400">
            KC Garments sells Kumaran Shirts and Satvik Shirts. Good quality clothes for
            daily wear and festivals. We deliver across Tamil Nadu, Kerala, Andhra Pradesh,
            and Karnataka.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">
            Shop
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/mens" className="transition hover:text-[#f0c14b]">
                Men&apos;s Shirts
              </Link>
            </li>
            <li>
              <Link href="/dhoti" className="transition hover:text-[#f0c14b]">
                Dhoti &amp; Veshti
              </Link>
            </li>
            <li>
              <Link href="/thundu" className="transition hover:text-[#f0c14b]">
                Cotton Towels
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
            Help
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

        {/* Location */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white">
            Contact Us
          </h4>
          <div className="space-y-3 text-xs text-stone-400">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#f0c14b]" />
              <span>Location: Tiruppur, Tamil Nadu</span>
            </p>
            <a href="mailto:care@kumaranshirts.in" className="flex items-center gap-2 transition hover:text-white">
              <Mail className="h-4 w-4 shrink-0 text-[#f0c14b]" />
              care@kumaranshirts.in
            </a>
            <a href="tel:+919842100456" className="flex items-center gap-2 transition hover:text-white">
              <Phone className="h-4 w-4 shrink-0 text-[#f0c14b]" />
              +91 98421 00456
            </a>
            <div className="flex items-center gap-3 pt-1 text-stone-300" aria-label="Social media">
              <a href="https://www.instagram.com/" aria-label="Instagram" className="transition hover:text-[#f0c14b]"><Instagram className="h-4 w-4" /></a>
              <a href="https://www.facebook.com/" aria-label="Facebook" className="transition hover:text-[#f0c14b]"><Facebook className="h-4 w-4" /></a>
              <a href="https://www.youtube.com/" aria-label="YouTube" className="transition hover:text-[#f0c14b]"><Youtube className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} KC Garments — Kumaran Shirts. All rights reserved.</p>
          <p>Made in Tamil Nadu, India.</p>
        </div>
      </div>
    </footer>
  );
}
