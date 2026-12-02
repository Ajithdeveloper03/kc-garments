'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  User,
  Heart,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: "Men's", href: '/mens' },
  { label: "Women's", href: '/womens' },
  { label: 'Dhoti', href: '/dhoti' },
  { label: 'Towels', href: '/thundu' },
  { label: 'Combo Offers', href: '/combo', highlight: true },
  { label: 'Accessories', href: '/accessories' },
];

const SEARCH_CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'mens', label: "Men's" },
  { value: 'womens', label: "Women's" },
  { value: 'dhoti', label: 'Dhoti' },
  { value: 'thundu', label: 'Towels' },
  { value: 'combo', label: 'Combo Offers' },
  { value: 'accessories', label: 'Accessories' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchCategory !== 'all') params.set('category', searchCategory);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Tier — Reference-inspired sleek dark utility bar */}
      <div className="bg-[#131921] text-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-3 sm:gap-5 sm:px-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-sm border border-transparent px-1.5 py-1 transition hover:border-white/30"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0c14b] font-display text-sm font-bold tracking-tight text-[#131921] shadow-sm">
              KS
            </div>
            <div className="leading-none">
              <span className="block font-display text-base font-bold tracking-wide text-white sm:text-lg">
                Kumaran <span className="text-[#f0c14b]">Shirts</span>
              </span>
              <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.22em] text-stone-400">
                by KC Garments
              </span>
            </div>
          </Link>

          {/* Shop Location */}
          <div className="hidden shrink-0 items-center gap-1.5 rounded-sm border border-transparent px-2 py-1 text-left transition hover:border-white/30 lg:flex">
            <MapPin className="mt-1 h-4 w-4 text-[#f0c14b]" />
            <div className="leading-tight">
              <span className="block text-[11px] text-stone-300">Shop</span>
              <span className="block text-xs font-semibold text-white">Location</span>
            </div>
          </div>

          {/* Central Search Bar with Category Dropdown */}
          <form
            onSubmit={handleSearch}
            className="hidden flex-1 items-center overflow-hidden rounded-md bg-white ring-2 ring-transparent transition focus-within:ring-[#f0c14b] md:flex"
          >
            <div className="relative flex h-10 shrink-0 items-center border-r border-stone-200 bg-stone-100">
              <select
                aria-label="Search category"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="h-full cursor-pointer appearance-none bg-transparent pl-3 pr-7 text-xs font-medium text-stone-700 focus:outline-none"
              >
                {SEARCH_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-stone-500" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Kumaran Shirts, Veshti, Kurtas, Combos..."
              className="h-10 flex-1 bg-white px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />

            <button
              type="submit"
              aria-label="Search"
              className="flex h-10 w-12 shrink-0 items-center justify-center bg-[#f0c14b] text-[#131921] transition hover:bg-[#e5b33a]"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>

          {/* Right Utility Actions: Account, Wishlist, Cart */}
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            {/* Account */}
            <Link
              href="/account"
              className="flex items-center gap-2 rounded-sm border border-transparent px-2 py-1.5 transition hover:border-white/30"
              title="Customer Service"
            >
              <User className="h-5 w-5 text-stone-200" />
              <div className="hidden text-left leading-tight xl:block">
                <span className="block text-[11px] text-stone-300">Hello, Guest</span>
                <span className="block text-xs font-semibold text-white">
                  Customer Service
                </span>
              </div>
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative flex items-center gap-1.5 rounded-sm border border-transparent px-2 py-1.5 transition hover:border-white/30"
              title="Wishlist"
            >
              <div className="relative">
                <Heart className="h-5 w-5 text-stone-200" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#f0c14b] px-1 text-[10px] font-bold text-[#131921]">
                    {wishlist.length}
                  </span>
                )}
              </div>
              <span className="hidden text-xs font-semibold text-white xl:inline">
                Wishlist
              </span>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 rounded-sm border border-transparent px-2 py-1.5 transition hover:border-white/30"
              title="Shopping Cart"
            >
              <div className="relative">
                <ShoppingCart className="h-5 w-5 text-stone-100" />
                <span className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#f0c14b] px-1 text-[10px] font-bold text-[#131921]">
                  {cartCount}
                </span>
              </div>
              <span className="hidden text-xs font-bold text-white sm:inline">
                Cart
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-white/10 px-3 pb-2.5 pt-2 md:hidden">
          <form
            onSubmit={handleSearch}
            className="flex items-center overflow-hidden rounded-md bg-white"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Kumaran Shirts, Dhoti, Combos..."
              className="h-9 flex-1 bg-white px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-9 w-10 items-center justify-center bg-[#f0c14b] text-[#131921]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Tier — Navigation Bar (Reference-inspired secondary bar) */}
      <div className="bg-[#232f3e] text-white">
        <div className="mx-auto flex h-11 max-w-[1440px] items-center gap-2 px-3 sm:px-6">
          {/* "All" Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex shrink-0 items-center gap-1.5 rounded-sm border border-transparent px-2 py-1 text-xs font-bold text-white transition hover:border-white/40"
          >
            <Menu className="h-4 w-4" />
            <span>All</span>
          </button>

          {/* Horizontal Category Links */}
          <nav
            aria-label="Main Navigation"
            className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-1 rounded-sm border px-2.5 py-1 text-xs font-medium tracking-wide transition ${
                    isActive
                      ? 'border-[#f0c14b]/70 bg-white/10 text-[#f0c14b]'
                      : item.highlight
                      ? 'border-transparent text-[#f0c14b] hover:border-white/30'
                      : 'border-transparent text-stone-100 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {item.highlight && <Sparkles className="h-3 w-3" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Promo Tag */}
          <div className="hidden shrink-0 items-center text-[11px] font-medium text-stone-300 lg:flex">
            Free Shipping on Orders Above ₹1,499
          </div>
        </div>
      </div>

      {/* Slide-out All Categories Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity"
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#faf9f6] text-[#1a1a18] shadow-2xl">
            <div className="flex items-center justify-between bg-[#131921] px-5 py-4 text-white">
              <div>
                <p className="font-display text-base font-bold">
                  Kumaran <span className="text-[#f0c14b]">Shirts</span>
                </p>
                <p className="text-[10px] uppercase tracking-widest text-stone-400">
                  KC Garments
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-full p-1 text-stone-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                Shop by Category
              </p>
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-200/70"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <hr className="my-4 border-stone-200" />

              <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                Your Account
              </p>
              <div className="flex flex-col gap-1">
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-200/70"
                >
                  My Orders
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-200/70"
                >
                  Customer Service
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-200/70"
                >
                  Wishlist ({wishlist.length})
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-200/70"
                >
                  Shopping Cart ({cartCount})
                </Link>
              </div>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
