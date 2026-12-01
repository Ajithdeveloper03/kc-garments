'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import {
  formatINR,
  getDiscountPercent,
  getProductBySlug,
  products,
} from '@/lib/products';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const product = getProductBySlug(slug);

  const { addToCart, startBuyNow, toggleWishlist, isInWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || 'Free Size');
  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0]?.name || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[420px] max-w-[1440px] flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#1a1a18]">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-[#6b6860]">
          The item you are looking for may have been moved or is out of stock.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-md bg-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    startBuyNow(product, selectedSize, selectedColor, quantity);
    router.push('/checkout?mode=buynow');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumbs */}
      <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#7a766d]">
        <Link href="/" className="hover:text-[#1a1a18]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/${product.category}`} className="hover:text-[#1a1a18]">
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#1a1a18]">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#e5e1d8] bg-[#ede8dd]">
            <img
              src={product.images[activeImage] || product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover object-top"
            />
            {discount > 0 && (
              <span className="absolute left-4 top-4 rounded-md bg-[#1a1a18] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#f0c14b]">
                {discount}% OFF
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-20 w-16 overflow-hidden rounded-lg border-2 transition ${
                    activeImage === idx
                      ? 'border-[#1a1a18]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col lg:col-span-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
            Kumaran Shirts • {product.categoryLabel}
          </span>

          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1a1a18] sm:text-4xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#efeae0] px-3 py-1 text-xs font-bold text-[#1a1a18]">
              <Star className="h-3.5 w-3.5 fill-[#d49a2a] text-[#d49a2a]" />
              {product.rating}
            </div>
            <span className="text-xs text-[#6b6860]">
              {product.reviews} Verified Reviews
            </span>
            <span className="text-xs font-semibold text-[#3f6a3c]">
              • In Stock ({product.stock} left)
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-6 flex items-baseline gap-3 border-y border-[#e5e1d8] py-5">
            <span className="text-3xl font-bold text-[#1a1a18]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-base text-[#928d82] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="rounded bg-[#e6efe5] px-2 py-0.5 text-xs font-bold text-[#2f5d2c]">
                You save {formatINR(product.originalPrice - product.price)} ({discount}%)
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#57544d]">
            {product.description}
          </p>

          <p className="mt-3 text-xs text-[#6b6860]">
            <strong className="text-[#1a1a18]">Fabric &amp; Craft:</strong> {product.fabric}
          </p>

          {/* Color Selector */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1a1a18]">
              Color:{' '}
              <span className="font-normal normal-case text-[#6b6860]">
                {selectedColor}
              </span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition ${
                      active
                        ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                        : 'border-[#dcd7cc] bg-[#fbfaf7] text-[#1a1a18] hover:border-[#1a1a18]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1a1a18]">
              Select Size
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((sz) => {
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[48px] rounded-md border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-[#1a1a18] bg-[#1a1a18] text-white'
                        : 'border-[#dcd7cc] bg-[#fbfaf7] text-[#1a1a18] hover:border-[#1a1a18]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a1a18]">
              Quantity
            </span>
            <div className="inline-flex items-center rounded-md border border-[#dcd7cc] bg-[#fbfaf7]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-9 w-9 items-center justify-center text-[#1a1a18] hover:bg-stone-200/60"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
                className="flex h-9 w-9 items-center justify-center text-[#1a1a18] hover:bg-stone-200/60"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border-2 border-[#1a1a18] bg-transparent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1a1a18] transition hover:bg-[#1a1a18] hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#1a1a18] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f0c14b] transition hover:bg-[#32322e]"
            >
              <Zap className="h-4 w-4" />
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label="Toggle wishlist"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[#dcd7cc] bg-[#fbfaf7] transition hover:border-[#1a1a18]"
            >
              <Heart
                className={`h-5 w-5 ${
                  wishlisted ? 'fill-[#b9382c] text-[#b9382c]' : 'text-[#1a1a18]'
                }`}
              />
            </button>
          </div>

          {/* Promises */}
          <div className="mt-8 grid grid-cols-1 gap-3 rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs">
              <Truck className="h-4 w-4 shrink-0 text-[#a96f52]" />
              <span>Free delivery over ₹1,499</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <RefreshCw className="h-4 w-4 shrink-0 text-[#a96f52]" />
              <span>7-day easy exchange</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#a96f52]" />
              <span>KC Garments Quality</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#e5e1d8] pt-14">
          <h2 className="mb-8 font-display text-2xl font-semibold text-[#1a1a18] sm:text-3xl">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
