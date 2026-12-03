'use client';

import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Product, formatINR, getDiscountPercent } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

interface CategoryListingProps {
  title: string;
  items: Product[];
  initialSearch?: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'rating';
type BrandFilter = 'ALL' | 'Kumaran Shirts' | 'Satvik Shirts';

export default function CategoryListing({
  title,
  items,
  initialSearch = '',
}: CategoryListingProps) {
  const [search, setSearch] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [selectedColor, setSelectedColor] = useState<string>('ALL');
  const [selectedBrand, setSelectedBrand] = useState<BrandFilter>('ALL');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    items.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [items]);

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((p) => p.colors.forEach((c) => map.set(c.name, c.hex)));
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [items]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = items.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.description} ${p.categoryLabel} ${p.fabric}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedSize !== 'ALL' && !p.sizes.includes(selectedSize)) return false;
      if (
        selectedColor !== 'ALL' &&
        !p.colors.some((c) => c.name === selectedColor)
      ) {
        return false;
      }
      if (selectedBrand !== 'ALL' && p.brand !== selectedBrand) return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'discount':
        return [...list].sort(
          (a, b) =>
            getDiscountPercent(b.price, b.originalPrice) -
            getDiscountPercent(a.price, a.originalPrice)
        );
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [items, search, selectedSize, selectedColor, selectedBrand, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedSize('ALL');
    setSelectedColor('ALL');
    setSelectedBrand('ALL');
    setMaxPrice(5000);
    setSortBy('featured');
  };

  const hasActiveFilters =
    search !== '' ||
    selectedSize !== 'ALL' ||
    selectedColor !== 'ALL' ||
    selectedBrand !== 'ALL' ||
    maxPrice < 5000;
  const showBrandFilter = items.some((product) => product.category === 'mens');

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
      {/* Toolbar: Filter toggle, Search, Sort */}
      <div className="mb-6 grid grid-cols-1 items-center gap-3 rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-3.5 sm:grid-cols-[1fr_auto_1fr]">
        <h1 className="order-1 w-full text-center font-display text-2xl font-semibold tracking-tight text-[#1a1a18] sm:order-2 sm:justify-self-center sm:text-3xl">
          {title}
        </h1>

        <div className="order-2 flex min-w-0 items-center gap-3 sm:order-1 sm:justify-self-start">
          <button
            type="button"
            onClick={() => setShowFiltersMobile((v) => !v)}
            className="inline-flex items-center gap-2 rounded-md border border-[#dcd7cc] bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#1a1a18] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>

          <div className="relative flex min-w-0 flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#8a857b]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search in ${title}...`}
              className="w-full min-w-0 rounded-md border border-[#dcd7cc] bg-white py-2 pl-9 pr-2 text-xs text-[#1a1a18] placeholder:text-[#9a958b] focus:border-[#1a1a18] focus:outline-none sm:w-72 sm:flex-none sm:pr-3"
            />
          </div>
        </div>

        <div className="order-3 flex items-center gap-2.5 text-xs sm:justify-self-end">
          <label htmlFor="sort-select" className="font-semibold text-[#6b6860]">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-md border border-[#dcd7cc] bg-white px-3 py-2 text-xs font-semibold text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Main Content: Sidebar Filters + Product Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Filters Sidebar */}
        <aside
          className={`lg:col-span-3 ${
            showFiltersMobile ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="sticky top-32 space-y-6 rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-5">
            <div className="flex items-center justify-between border-b border-[#ece7dc] pb-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#1a1a18]">
                Filters
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#a96f52] hover:underline"
                >
                  <X className="h-3 w-3" /> Clear All
                </button>
              )}
            </div>

            {/* Price Filter */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-[#4f4c45]">
                  Max Price
                </span>
                <span className="font-bold text-[#1a1a18]">{formatINR(maxPrice)}</span>
              </div>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#1a1a18]"
              />
              <div className="mt-1 flex justify-between text-[10px] text-[#8a857b]">
                <span>₹500</span>
                <span>₹5,000</span>
              </div>
            </div>

            {showBrandFilter && (
              <div className="border-t border-[#ece7dc] pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#4f4c45]">
                  Brand
                </p>
                <div className="flex flex-col gap-2">
                  {(['Kumaran Shirts', 'Satvik Shirts'] as const).map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      aria-pressed={selectedBrand === brand}
                      onClick={() => setSelectedBrand((current) => current === brand ? 'ALL' : brand)}
                      className={`flex items-center gap-2 text-left text-xs transition ${
                        selectedBrand === brand ? 'font-bold text-[#1a1a18]' : 'text-[#4f4c45] hover:text-[#a96f52]'
                      }`}
                    >
                      <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${selectedBrand === brand ? 'border-[#1a1a18]' : 'border-[#b9b3a8]'}`}>
                        {selectedBrand === brand && <span className="h-2 w-2 rounded-full bg-[#1a1a18]" />}
                      </span>
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Filter */}
            {allSizes.length > 0 && (
              <div className="border-t border-[#ece7dc] pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#4f4c45]">
                  Size
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSize('ALL')}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition ${
                      selectedSize === 'ALL'
                        ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                        : 'border-[#dcd7cc] bg-white text-[#4f4c45] hover:border-[#1a1a18]'
                    }`}
                  >
                    All
                  </button>
                  {allSizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition ${
                        selectedSize === sz
                          ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                          : 'border-[#dcd7cc] bg-white text-[#4f4c45] hover:border-[#1a1a18]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Filter */}
            {allColors.length > 0 && (
              <div className="border-t border-[#ece7dc] pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#4f4c45]">
                  Color
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedColor('ALL')}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition ${
                      selectedColor === 'ALL'
                        ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                        : 'border-[#dcd7cc] bg-white text-[#4f4c45]'
                    }`}
                  >
                    All
                  </button>
                  {allColors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition ${
                        selectedColor === c.name
                          ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                          : 'border-[#dcd7cc] bg-white text-[#4f4c45] hover:border-[#1a1a18]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-8 text-center">
              <p className="font-display text-2xl font-semibold text-[#1a1a18]">
                No matching products found
              </p>
              <p className="mt-2 text-sm text-[#6b6860]">
                Try adjusting your price range, size, or search term.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-md bg-[#1a1a18] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
