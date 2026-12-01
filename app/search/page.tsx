'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import CategoryListing from '@/components/CategoryListing';
import { CategorySlug, getCategoryBySlug, products } from '@/lib/products';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') as CategorySlug | null;

  const filteredByCategory = categoryParam
    ? products.filter((p) => p.category === categoryParam)
    : products;

  const catInfo = categoryParam ? getCategoryBySlug(categoryParam) : undefined;

  return (
    <CategoryListing
      eyebrow="Kumaran Shirts Catalog"
      title={
        q
          ? `Search results for "${q}"`
          : catInfo
          ? catInfo.name
          : 'All Collections'
      }
      description={
        catInfo
          ? catInfo.description
          : 'Browse the complete KC Garments & Kumaran Shirts collection — shirts, women’s wear, veshtis, handloom thundus, combos, and accessories.'
      }
      items={filteredByCategory}
      initialSearch={q}
    />
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-16 text-center text-sm text-[#6b6860]">
          Loading catalog...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
