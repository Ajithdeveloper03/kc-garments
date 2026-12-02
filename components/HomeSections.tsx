'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Star, Quote } from 'lucide-react';
import { categories, products, testimonials } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default function HomeSections() {
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 8);
  const comboProducts = products.filter((p) => p.category === 'combo');

  const categoryImages = (slug: (typeof categories)[number]['slug'], fallback: string) => {
    const images = products
      .filter((product) => product.category === slug)
      .flatMap((product) => product.images)
      .filter((image, index, all) => all.indexOf(image) === index)
      .slice(0, 3);

    while (images.length < 3) images.push(fallback);
    return images;
  };

  return (
    <>
      {/* Section 2: Shop by Category */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
              Curated Wardrobe
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1a1a18] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 border-b border-[#1a1a18] pb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1a1a18] transition hover:text-[#a96f52]"
          >
            View All Collections
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => {
            const images = categoryImages(cat.slug, cat.image);
            return (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="category-card group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-xl bg-[#e7e1d4]"
            >
              <div className="category-image-track absolute inset-0">
                {[...images, images[0]].map((image, index) => (
                  <img
                    key={`${cat.slug}-${index}`}
                    src={image}
                    alt={index === 0 ? cat.name : ''}
                    aria-hidden={index !== 0}
                    className="h-1/4 w-full object-cover object-top"
                  />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="relative z-10 p-4 text-white">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f0c14b]">
                  {cat.eyebrow}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold leading-tight">
                  {cat.name}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-stone-200 transition group-hover:translate-x-1">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
            );
          })}
        </div>
      </section>

      {/* Section 3: Trending / Bestselling Products */}
      <section className="border-y border-[#e5e1d8] bg-[#f3f0e8]/70">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
                Customer Favourites
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1a1a18] sm:text-4xl">
                Trending &amp; Bestselling
              </h2>
            </div>
            <Link
              href="/mens"
              className="inline-flex items-center gap-2 border-b border-[#1a1a18] pb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1a1a18] transition hover:text-[#a96f52]"
            >
              Shop Bestsellers
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Special Offers & Combo Collections */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="overflow-hidden rounded-2xl bg-[#1a1a18] text-[#f7f5ef] shadow-xl">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0c14b]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f0c14b]">
                <Sparkles className="h-3.5 w-3.5" />
                Exclusive KC Garments Combos
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Special Offers &amp; Festive Combo Sets
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-300">
                Save up to 31% on our handpicked Executive Shirt Duos and Grand Festive
                Shirt, Veshti &amp; Thundu Gift Boxes. Tailored for weddings, festivals, and
                smart everyday dressing.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:max-w-md">
                <div>
                  <p className="font-display text-2xl font-bold text-[#f0c14b]">Up to 31%</p>
                  <p className="text-xs text-stone-400">Instant Combo Savings</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#f0c14b]">Gift Ready</p>
                  <p className="text-xs text-stone-400">Premium KC Garments Box</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/combo"
                  className="inline-flex items-center gap-2 rounded-md bg-[#f0c14b] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#131921] transition hover:bg-[#e5b33a]"
                >
                  Shop All Combos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 bg-[#242421] p-6 sm:grid-cols-2 sm:p-8 lg:col-span-6">
              {comboProducts.map((combo) => (
                <div
                  key={combo.id}
                  className="rounded-xl bg-[#fbfaf7] p-3 text-[#1a1a18]"
                >
                  <ProductCard product={combo} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Customer Testimonials */}
      <section className="border-t border-[#e5e1d8] bg-[#f3f0e8]/60">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="mb-10 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
              Loved Across India
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1a1a18] sm:text-4xl">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#d49a2a] text-[#d49a2a]"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#d8cfb8]" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4f4c45]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#ece7dc] pt-4">
                  <p className="text-sm font-bold text-[#1a1a18]">{t.name}</p>
                  <p className="text-xs text-[#7a766d]">{t.location}</p>
                  <p className="mt-1 text-[11px] font-medium text-[#a96f52]">
                    Verified Buyer • {t.product}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
