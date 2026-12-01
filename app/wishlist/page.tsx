'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center text-sm text-[#6b6860]">
        Loading wishlist...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="mb-8 border-b border-[#e5e1d8] pb-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
          Saved Styles
        </span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-[#1a1a18] sm:text-4xl">
          My Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#e5e1d8] bg-[#fbfaf7] p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#efeae0] text-[#a96f52]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-[#1a1a18]">
            No saved items yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6b6860]">
            Tap the heart icon on any Kumaran Shirts product to save it here for later.
          </p>
          <Link
            href="/mens"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#f0c14b]"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
