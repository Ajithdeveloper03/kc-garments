'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Banknote,
  Flame,
  RotateCcw,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react';
import { heroSlides } from '@/lib/products';

export default function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    /* Off-white hero banner with orange accent theme, 3 full-background sliding images & cursor animation */
    <section
      className="relative overflow-hidden border-b border-[#e5e1d8] bg-[#f7f5ef]"
    >
      {/* 3-Slide Full-Width Background Crossfade Container */}
      <div className="relative z-10 h-[460px] w-full sm:h-[570px] lg:h-[580px]">
        {heroSlides.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isActive
                ? 'z-10 opacity-100 pointer-events-auto'
                : 'z-0 opacity-0 pointer-events-none'
                }`}
            >
              {/* Full-Width Cover Background Image (aligned to top so head is not hidden under header) */}
              <img
                src={`/kc-garments${slide.image}`}
                alt={slide.heading}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-all duration-1000 ease-in-out ${isActive ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
                  }`}
              />

              {/* Full-banner soft overlay on mobile & tablet view */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-[#f7f5ef]/75 lg:hidden"
              />

              {/* Bottom-only soft fade so the bottom edge of the models blends seamlessly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f7f5ef] via-[#f7f5ef]/65 to-transparent"
              />

              {/* Left Promotional Content — Aligned inside 1440px container */}
              <div className="relative z-10 mx-auto h-full max-w-[1440px]">
                <div
                  data-hero-content
                  className={`max-w-xl px-4 py-4 pt-5 transition-all duration-1000 ease-in-out sm:px-6 sm:py-0 sm:pt-10 lg:px-10 lg:pt-12 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                    }`}
                >
                  {/* Top E-Commerce Highlight Strip */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ea580c] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                      <Flame className="h-3.5 w-3.5" />
                      Sale is Live
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#fed7aa] bg-[#fff7ed] px-3 py-1 text-[11px] font-semibold text-[#9a3412]">
                      <Star className="h-3 w-3 fill-[#ea580c] text-[#ea580c]" />
                      4.9/5 • 15,000+ Happy Customers
                    </span>
                  </div>

                  {/* Main Hero Copy */}
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#ea580c]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {slide.eyebrow}
                    </span>

                    <h1 className="mt-2.5 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-[#1a1a18] sm:text-5xl lg:text-[50px]">
                      {slide.heading}
                    </h1>

                    <p className="mt-3 text-sm leading-relaxed text-[#57544d] sm:text-base">
                      {slide.description}
                    </p>

                    {/* Discount Offer Pill */}
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#fdba74] bg-[#fff7ed] px-4 py-1.5 text-xs font-bold tracking-wide text-[#c2410c]">
                      <span className="h-2 w-2 rounded-full bg-[#ea580c]" />
                      {slide.offer}
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-4 flex flex-nowrap items-center gap-2 sm:mt-5 sm:gap-3.5">
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#ea580c] px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-md transition hover:bg-[#c2410c] sm:gap-2 sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
                      >
                        {slide.ctaText}
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </Link>
                      <Link
                        href="/combo"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[#ea580c]/40 bg-white/90 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#c2410c] transition hover:border-[#ea580c] hover:bg-[#fff7ed] sm:gap-2 sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
                      >
                        View Combos
                      </Link>
                    </div>

                    {/* Highlighted Brands + Trust Strip (fades with each slide, tight spacing below buttons) */}
                    <div className="mt-4 sm:mt-5">
                      <div className="mb-2 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar sm:gap-2">
                        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] text-[#57544d] sm:text-[10px] sm:tracking-[0.18em]">
                          <Award className="h-3 w-3 text-[#ea580c] sm:h-3.5 sm:w-3.5" />
                          Our Brands:
                        </span>
                        <Link
                          href="/mens"
                          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#131921] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#f0c14b] shadow-xs transition hover:bg-[#232f3e] sm:gap-1.5 sm:px-3 sm:text-[11px]"
                        >
                          <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                          Kumaran Shirts
                        </Link>
                        <Link
                          href="/mens"
                          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#ea580c] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-xs transition hover:bg-[#c2410c] sm:gap-1.5 sm:px-3 sm:text-[11px]"
                        >
                          <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                          Satvik Shirts
                        </Link>
                      </div>

                      <div className="grid grid-cols-3 items-center gap-1.5 rounded-xl border border-[#e5e1d8] bg-white/95 px-2.5 py-2 text-[10px] font-semibold text-[#1a1a18] shadow-sm backdrop-blur-md sm:flex sm:flex-wrap sm:justify-between sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-xs">
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff7ed] text-[#ea580c] sm:h-6 sm:w-6">
                            <RotateCcw className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </span>
                          <span className="leading-tight">7 Days Easy Return</span>
                        </div>

                        <span className="hidden h-4 w-px bg-[#dcd7cc] sm:inline-block" aria-hidden="true" />

                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff7ed] text-[#ea580c] sm:h-6 sm:w-6">
                            <Banknote className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </span>
                          <span className="leading-tight">Cash on Delivery</span>
                        </div>

                        <span className="hidden h-4 w-px bg-[#dcd7cc] sm:inline-block" aria-hidden="true" />

                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff7ed] text-[#ea580c] sm:h-6 sm:w-6">
                            <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </span>
                          <span className="leading-tight">Lowest Prices</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
