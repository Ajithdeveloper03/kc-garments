'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles, X } from 'lucide-react';
import { categories, products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

const fashionVideoList = [
  { id: 'nVrUEq9IiD8', title: 'Sudathi Saree Customer Review' },
  { id: '6FWxctKevJQ', title: 'Ready to Wear Saree Review' },
  { id: 'Hzbt8Wgat10', title: 'Designer Kurta Customer Review' },
  { id: '8mAzjj13zK4', title: 'Clothing Customer Review' },
];

const categoryCardImages: Record<(typeof categories)[number]['slug'], string[]> = {
  mens: [
    '/kc-garments/KC-Garments-images/shirt1.jpg',
    '/kc-garments/KC-Garments-images/shirt2.jpg',
    '/kc-garments/KC-Garments-images/shirt3.jpg',
  ],
  womens: [
    '/kc-garments/KC-Garments-images/women1.jpg',
    '/kc-garments/KC-Garments-images/women2.jpg',
    '/kc-garments/KC-Garments-images/saree5.jpg',
  ],
  dhoti: [
    '/kc-garments/KC-Garments-images/vesti1.webp',
    '/kc-garments/KC-Garments-images/vesti3.jpeg',
    '/kc-garments/KC-Garments-images/vesti4.jpeg',
  ],
  thundu: [
    '/kc-garments/KC-Garments-images/thundu1.jpeg',
    '/kc-garments/KC-Garments-images/thundu3.jpeg',
    '/kc-garments/KC-Garments-images/thundu4.jpeg',
  ],
  combo: [
    '/kc-garments/KC-Garments-images/combo.jpg',
    '/kc-garments/KC-Garments-images/shirt5.jpg',
    '/kc-garments/KC-Garments-images/shirt6.jpg',
  ],
  accessories: [
    '/kc-garments/KC-Garments-images/accessories1.jpg',
    '/kc-garments/KC-Garments-images/accessories2.jpg',
    '/kc-garments/KC-Garments-images/accessories3.jpg',
  ],
};

export default function HomeSections() {
  const [selectedVideo, setSelectedVideo] = useState<(typeof fashionVideoList)[number] | null>(null);
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 8);
  const comboProducts = products.filter((p) => p.category === 'combo');
  const fashionVideos = fashionVideoList;

  return (
    <>
      {/* Section 2: Shop by Category */}
      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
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
            const images = categoryCardImages[cat.slug];
            return (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="category-card group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-xl bg-[#e7e1d4]"
            >
              <div
                className={`category-image-track category-image-track-${images.length} absolute inset-0`}
                style={{ '--image-count': images.length } as React.CSSProperties}
              >
                {images.map((image, index) => (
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
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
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
      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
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

      {/* Section 5: Video testimonials */}
      <section className="border-t border-[#e5e1d8] bg-[#f3f0e8]/60">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="mb-6 text-center">
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1a1a18] sm:text-4xl">
              Testimonials
            </h2>
          </div>

          <div className="mx-auto grid max-w-[1200px] grid-cols-2 justify-items-center gap-4 sm:grid-cols-4">
            {fashionVideos.map((video) => (
              <div key={video.id} className="w-full max-w-[260px] overflow-hidden rounded-xl bg-[#1a1a18] shadow-sm">
                <div className="relative aspect-[9/16]">
                  <iframe
                    src={selectedVideo ? 'about:blank' : `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1&playlist=${video.id}&playsinline=1`}
                    title={video.title}
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(video)}
                    aria-label={`Watch ${video.title}`}
                    className="absolute inset-0 flex items-center justify-center bg-transparent text-white transition hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 shadow-lg">
                      <Play className="ml-1 h-5 w-5 fill-current" />
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          onClick={() => setSelectedVideo(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedVideo(null)}
            aria-label="Close video"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative h-[82vh] aspect-[9/16] overflow-hidden rounded-xl bg-black"
            onClick={(event) => event.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&controls=1&playsinline=1&rel=0`}
              title={selectedVideo.title}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
