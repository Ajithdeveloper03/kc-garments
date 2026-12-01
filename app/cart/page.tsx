'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/products';

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    updateCartItemSize,
    removeFromCart,
    cartSubtotal,
    cartSavings,
    shippingCost,
    cartTotal,
    hydrated,
  } = useStore();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center text-sm text-[#6b6860]">
        Loading your cart...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="mb-8 border-b border-[#e5e1d8] pb-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
          Kumaran Shirts
        </span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-[#1a1a18] sm:text-4xl">
          Shopping Cart
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#e5e1d8] bg-[#fbfaf7] p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#efeae0] text-[#a96f52]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-[#1a1a18]">
            Your cart is empty
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6b6860]">
            Explore our latest Giza cotton shirts, handloom veshtis, and festive combo
            offers to fill your bag.
          </p>
          <Link
            href="/mens"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#f0c14b] transition hover:bg-[#32322e]"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-4 rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  className="h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-[#ede8dd]"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-full w-full object-cover object-top"
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8a857b]">
                    {item.product.categoryLabel}
                  </span>
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="mt-0.5 font-display text-lg font-semibold text-[#1a1a18] hover:text-[#a96f52]"
                  >
                    {item.product.name}
                  </Link>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#6b6860]">
                    <label className="inline-flex items-center gap-1.5">
                      <span>Size:</span>
                      <select
                        value={item.size}
                        onChange={(e) => updateCartItemSize(item.key, e.target.value)}
                        className="rounded border border-[#dcd7cc] bg-white px-2 py-1 text-xs font-semibold text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                      >
                        {item.product.sizes.map((sz) => (
                          <option key={sz} value={sz}>
                            {sz}
                          </option>
                        ))}
                      </select>
                    </label>
                    <span>•</span>
                    <span>
                      Color: <strong className="text-[#1a1a18]">{item.color}</strong>
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    {/* Quantity Controls */}
                    <div className="inline-flex items-center rounded-md border border-[#dcd7cc] bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center text-[#1a1a18] hover:bg-stone-100"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center text-[#1a1a18] hover:bg-stone-100"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8a857b] transition hover:text-[#b9382c]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-base font-bold text-[#1a1a18]">
                    {formatINR(item.product.price * item.quantity)}
                  </p>
                  {item.product.originalPrice > item.product.price && (
                    <p className="text-xs text-[#928d82] line-through">
                      {formatINR(item.product.originalPrice * item.quantity)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 rounded-xl border border-[#e5e1d8] bg-[#efeae0] p-6">
              <h2 className="border-b border-[#dcd4c4] pb-4 font-display text-2xl font-semibold text-[#1a1a18]">
                Order Summary
              </h2>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-[#57544d]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1a1a18]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                {cartSavings > 0 && (
                  <div className="flex justify-between text-[#2f5d2c]">
                    <span>Total Savings</span>
                    <span className="font-semibold">−{formatINR(cartSavings)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57544d]">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#1a1a18]">
                    {shippingCost === 0 ? 'FREE' : formatINR(shippingCost)}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-[11px] text-[#7a766d]">
                    Add {formatINR(1499 - cartSubtotal)} more for free shipping.
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#dcd4c4] pt-4">
                <span className="text-sm font-bold uppercase tracking-wider text-[#1a1a18]">
                  Total
                </span>
                <span className="text-2xl font-bold text-[#1a1a18]">
                  {formatINR(cartTotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-[#1a1a18] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f0c14b] transition hover:bg-[#32322e]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="mt-3 text-center text-[11px] text-[#7a766d]">
                Cash on Delivery &amp; Razorpay Online Payment available
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
