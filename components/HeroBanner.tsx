'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Flame,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react';
import {
  formatINR,
  getDiscountPercent,
  heroSlides,
  products,
} from '@/lib/products';
import HeroPatternCanvas from '@/components/HeroPatternCanvas';

export default function HeroBanner() {
  const [cursor, setCursor] = useState({ x: -300, y: -300, active: false });

  // Curated offer products for the bottom-left scrolling ticker (duplicated for seamless loop)
  const offerProducts = products.slice(0, 6);
  const marqueeItems = [...offerProducts, ...offerProducts];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('[data-hero-content]')) {
      setCursor((prev) => ({ ...prev, active: false }));
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    /* Off-white hero banner with orange accent theme, 3 full-background sliding images & cursor animation */
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden border-b border-[#e5e1d8] bg-[#f7f5ef]"
    >
      {/* Interactive cursor-reactive geometric pattern (□ △ × •) */}
      <HeroPatternCanvas />

      {/* Smooth cursor-following warm orange ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-20 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: cursor.x,
          top: cursor.y,
          opacity: cursor.active ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(249,115,22,0.20) 0%, rgba(234,88,12,0.08) 45%, transparent 70%)',
        }}
      />

      {/* 3-Slide Full-Background Crossfade Container */}
      <div className="relative z-10 mx-auto h-[640px] max-w-[1440px] sm:h-[650px] lg:h-[660px]">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            style={{ animationDelay: `${idx * 4}s` }}
            className="hero-fade-slide-3 absolute inset-0"
          >
            {/* Full-size Background Image (no overlay over the image) */}
            <img
              src={slide.image}
              alt={slide.heading}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-top"
            />

            {/* Bottom-only soft fade so the bottom edge of the models blends seamlessly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f7f5ef] via-[#f7f5ef]/65 to-transparent"
            />

            {/* Left Promotional Content — Shifted Slightly Higher */}
            <div data-hero-content className="relative z-10 max-w-xl px-4 pt-7 sm:px-6 lg:px-10 lg:pt-9">
              {/* Top E-Commerce Highlight Strip */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ea580c] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                  <Flame className="h-3.5 w-3.5" />
                  Season Sale Live
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#fed7aa] bg-[#fff7ed] px-3 py-1 text-[11px] font-semibold text-[#9a3412]">
                  <Star className="h-3 w-3 fill-[#ea580c] text-[#ea580c]" />
                  4.9/5 • 15,000+ Happy Buyers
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
                <div className="mt-5 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center gap-2 rounded-md bg-[#ea580c] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-[#c2410c]"
                  >
                    {slide.ctaText}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/combo"
                    className="inline-flex items-center gap-2 rounded-md border border-[#ea580c]/40 bg-white/90 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] transition hover:border-[#ea580c] hover:bg-[#fff7ed]"
                  >
                    View Combos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Bottom-Left 50% Width: Stationary Continuous Auto-Scrolling Offer Products Strip */}
        <div className="absolute bottom-5 left-0 z-20 w-full px-4 sm:px-6 lg:w-1/2 lg:px-10">
          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ea580c]">
            <Tag className="h-3.5 w-3.5" />
            Today&apos;s Hot Offers — Tap to Shop
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#fed7aa]/80 bg-white/85 py-1.5 shadow-sm backdrop-blur-md">
            <div className="hero-offer-track gap-3 px-3">
              {marqueeItems.map((item, index) => {
                const disc = getDiscountPercent(item.price, item.originalPrice);
                return (
                  <Link
                    key={`${item.id}-${index}`}
                    href={`/product/${item.slug}`}
                    className="flex w-52 shrink-0 items-center gap-2.5 rounded-lg border border-[#f3e8d8] bg-[#fffaf5] p-2 transition hover:border-[#ea580c] hover:shadow-xs"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-14 w-12 shrink-0 rounded-md object-cover object-top"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#1a1a18]">
                        {item.name}
                      </p>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="text-xs font-bold text-[#ea580c]">
                          {formatINR(item.price)}
                        </span>
                        <span className="text-[10px] text-[#928d82] line-through">
                          {formatINR(item.originalPrice)}
                        </span>
                      </div>
                      {disc > 0 && (
                        <span className="mt-0.5 inline-block rounded bg-[#ffedd5] px-1.5 py-0.5 text-[9px] font-bold text-[#c2410c]">
                          {disc}% OFF
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
