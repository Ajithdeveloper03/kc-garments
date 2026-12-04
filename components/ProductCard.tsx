'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingBag, Star, Zap } from 'lucide-react';
import { Product, formatINR, getDiscountPercent } from '@/lib/products';
import { useStore } from '@/context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { addToCart, startBuyNow, toggleWishlist, isInWishlist, requireAuth } = useStore();

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Free Size');
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || 'Standard'
  );
  const [justAdded, setJustAdded] = useState(false);

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    requireAuth('Please login or create an account to add items to your cart.', () => {
      addToCart(product, selectedSize, selectedColor, 1);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    });
  };

  const handleBuyNow = () => {
    requireAuth('Please login or create an account to buy now.', () => {
      startBuyNow(product, selectedSize, selectedColor, 1);
      const params = new URLSearchParams({
        mode: 'buynow',
        product: product.slug,
        size: selectedSize,
        color: selectedColor,
      });
      router.push(`/checkout?${params.toString()}`);
    });
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ede8dd]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-md bg-[#1a1a18] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#f0c14b] shadow-sm">
            {discount}% OFF
          </span>
        )}

        {/* Optional Tag */}
        {product.tag && (
          <span className="absolute bottom-3 left-3 rounded-md bg-[#fbfaf7]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1a1a18] backdrop-blur-xs">
            {product.tag}
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#fbfaf7]/90 text-[#1a1a18] shadow-sm backdrop-blur-xs transition hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? 'fill-[#b9382c] text-[#b9382c]' : 'text-[#1a1a18]'
            }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-[11px] text-[#7a766d]">
          <span className="font-semibold uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#1a1a18]">
            <Star className="h-3 w-3 fill-[#d49a2a] text-[#d49a2a]" />
            {product.rating}
            <span className="text-[#8a857b]">({product.reviews})</span>
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1.5 line-clamp-1 font-display text-base font-semibold text-[#1a1a18] transition hover:text-[#a96f52]"
        >
          {product.name}
        </Link>

        {/* Price Row */}
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-bold text-[#1a1a18]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#928d82] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          {discount > 0 && (
            <span className="text-[11px] font-bold text-[#3f6a3c]">
              Save {discount}%
            </span>
          )}
        </div>

        {/* Color Swatches */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a766d]">
            Color:
          </span>
          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => {
              const active = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`h-4 w-4 rounded-full border transition ${
                    active
                      ? 'scale-110 border-[#1a1a18] ring-2 ring-[#1a1a18]/25'
                      : 'border-stone-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Size Options */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1">
          {product.sizes.slice(0, 5).map((sz) => {
            const active = selectedSize === sz;
            const shortLabel = sz.length > 8 ? sz.split(' ')[0] : sz;
            return (
              <button
                key={sz}
                type="button"
                title={sz}
                onClick={() => setSelectedSize(sz)}
                className={`rounded border px-2 py-0.5 text-[10px] font-semibold transition ${
                  active
                    ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                    : 'border-[#dcd7cc] bg-white text-[#4f4c45] hover:border-[#1a1a18]'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        {/* Action Buttons: Add to Cart & Buy Now */}
        <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-[#ece7dc]">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider transition ${
              justAdded
                ? 'border-[#2f5d2c] bg-[#2f5d2c] text-white'
                : 'border-[#1a1a18] bg-transparent text-[#1a1a18] hover:bg-[#1a1a18] hover:text-white'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {justAdded ? 'Added ✓' : 'Add to Cart'}
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1a1a18] px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#f0c14b] transition hover:bg-[#32322e]"
          >
            <Zap className="h-3.5 w-3.5" />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
