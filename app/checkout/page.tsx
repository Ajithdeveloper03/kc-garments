'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { OrderRecord, useStore } from '@/context/StoreContext';
import { formatINR, getDiscountPercent, getProductBySlug } from '@/lib/products';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const isBuyNowMode = searchParams.get('mode') === 'buynow';
  const urlProductSlug = searchParams.get('product');
  const urlSize = searchParams.get('size');
  const urlColor = searchParams.get('color');

  const {
    cart,
    buyNowItem,
    user,
    openAuthModal,
    requireAuth,
    updateUserProfile,
    updateQuantity,
    updateBuyNowQuantity,
    placeOrder,
    showNotice,
    hydrated,
  } = useStore();

  const [urlBuyNowQty, setUrlBuyNowQty] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [processing, setProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    altPhone: '',
    address: '',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    pincode: '',
  });
  const [editingDelivery, setEditingDelivery] = useState(false);

  React.useEffect(() => {
    if (user) {
      setForm({
        fullName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        altPhone: user.altPhone || '',
        address: user.address || '',
        city: user.city || 'Tiruchirappalli',
        state: user.state || 'Tamil Nadu',
        pincode: user.pincode || '',
      });
    }
  }, [user]);

  const urlFallbackItem = React.useMemo(() => {
    if (!isBuyNowMode || !urlProductSlug) return null;
    const prod = getProductBySlug(urlProductSlug);
    if (!prod) return null;
    const sz = urlSize || prod.sizes[0] || 'Free Size';
    const col = urlColor || prod.colors[0]?.name || 'Standard';
    return {
      key: `${prod.id}::${sz}::${col}`,
      product: prod,
      size: sz,
      color: col,
      quantity: urlBuyNowQty,
    };
  }, [isBuyNowMode, urlProductSlug, urlSize, urlColor, urlBuyNowQty]);

  const resolvedBuyNowItem =
    buyNowItem && (!urlProductSlug || buyNowItem.product.slug === urlProductSlug)
      ? buyNowItem
      : urlFallbackItem;

  const activeItems =
    isBuyNowMode && resolvedBuyNowItem ? [resolvedBuyNowItem] : cart;

  const totalUnits = activeItems.reduce((s, i) => s + i.quantity, 0);
  const originalMrpTotal = activeItems.reduce(
    (s, i) => s + i.product.originalPrice * i.quantity,
    0
  );
  const subtotal = activeItems.reduce(
    (s, i) => s + i.product.price * i.quantity,
    0
  );
  const totalDiscount = Math.max(0, originalMrpTotal - subtotal);
  const shippingCost = subtotal === 0 || subtotal >= 1499 ? 0 : 99;
  const finalTotal = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const finalizeOrder = (method: 'cod' | 'razorpay', paymentId?: string) => {
    const order = placeOrder(
      {
        items: activeItems,
        subtotal,
        shipping: shippingCost,
        total: finalTotal,
        paymentMethod: method,
        paymentId,
        customer: form,
        status: method === 'razorpay' ? 'Paid' : 'Confirmed',
      },
      isBuyNowMode && Boolean(buyNowItem)
    );
    setConfirmedOrder(order);
    showNotice(`Order ${order.id} placed successfully!`);
  };

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const proceedOrderSubmit = async () => {
    if (activeItems.length === 0) return;

    if (paymentMethod === 'cod') {
      setProcessing(true);
      setTimeout(() => {
        finalizeOrder('cod');
        setProcessing(false);
      }, 600);
      return;
    }

    setProcessing(true);
    const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    if (razorpayKey) {
      const loaded = await loadRazorpayScript();
      if (loaded && window.Razorpay) {
        const rzp = new window.Razorpay({
          key: razorpayKey,
          amount: finalTotal * 100,
          currency: 'INR',
          name: 'Kumaran Shirts — KC Garments',
          description: 'Premium Apparel Order',
          prefill: {
            name: form.fullName,
            email: form.email,
            contact: form.phone,
          },
          theme: { color: '#131921' },
          handler: (response: { razorpay_payment_id: string }) => {
            finalizeOrder('razorpay', response.razorpay_payment_id);
            setProcessing(false);
          },
          modal: {
            ondismiss: () => setProcessing(false),
          },
        });
        rzp.open();
        return;
      }
    }

    showNotice('Authorizing Razorpay UPI / Card payment in demo mode...');
    setTimeout(() => {
      const demoPaymentId = `pay_KC${Math.floor(10000000 + Math.random() * 90000000)}`;
      finalizeOrder('razorpay', demoPaymentId);
      setProcessing(false);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeItems.length === 0) return;
    requireAuth('Please login or create an account to submit your order.', () => {
      if (!form.phone.trim() || !form.address.trim() || !form.pincode.trim()) {
        setEditingDelivery(true);
        showNotice('Please add your mobile number and delivery address.');
        return;
      }
      void proceedOrderSubmit();
    });
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center text-sm text-[#6b6860]">
        Loading checkout...
      </div>
    );
  }

  if (confirmedOrder) {
    return (
      <div className="mx-auto flex min-h-[520px] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e6efe5] text-[#2f5d2c]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
          Order Confirmed • {confirmedOrder.id}
        </span>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#1a1a18] sm:text-4xl">
          Thank you, {confirmedOrder.customer.fullName}!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6b6860]">
          We got your order and KC Garments is packing it now. We sent a message to{' '}
          <strong className="text-[#1a1a18]">{confirmedOrder.customer.email}</strong>.
        </p>

        <div className="mt-8 w-full rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-6 text-left text-sm">
          <div className="flex justify-between border-b border-[#ece7dc] pb-3">
            <span className="text-[#6b6860]">Payment Method</span>
            <span className="font-semibold text-[#1a1a18]">
              {confirmedOrder.paymentMethod === 'razorpay'
                ? `Razorpay Online (${confirmedOrder.paymentId})`
                : 'Cash on Delivery'}
            </span>
          </div>
          <div className="flex justify-between border-b border-[#ece7dc] py-3">
            <span className="text-[#6b6860]">Deliver To</span>
            <span className="text-right font-medium text-[#1a1a18]">
              {confirmedOrder.customer.address}, {confirmedOrder.customer.city},{' '}
              {confirmedOrder.customer.state} - {confirmedOrder.customer.pincode}
            </span>
          </div>
          <div className="flex justify-between pt-3 text-base font-bold text-[#1a1a18]">
            <span>Total Paid / Payable</span>
            <span>{formatINR(confirmedOrder.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/account"
            className="inline-flex items-center gap-2 rounded-md border border-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1a1a18] transition hover:bg-[#1a1a18] hover:text-white"
          >
            View My Orders
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#f0c14b] transition hover:bg-[#32322e]"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (activeItems.length === 0) {
    return (
      <div className="mx-auto flex min-h-[420px] max-w-[1440px] flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#1a1a18]">
          Your checkout bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#6b6860]">
          Select a product and click Buy Now or Add to Cart to proceed.
        </p>
        <Link
          href="/mens"
          className="mt-6 rounded-md bg-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#f0c14b]"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <div className="mb-8 border-b border-[#e5e1d8] pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
          {isBuyNowMode ? 'Quick Buy Checkout' : 'Safe Cart Checkout'}
        </span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-[#1a1a18] sm:text-4xl">
          Order Summary &amp; Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Flipkart-style Product Details + Customer + Address + Payment */}
        <div className="space-y-6 lg:col-span-8">
          {/* 1. Flipkart-Style Order Summary Card */}
          <section className="overflow-hidden rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] shadow-xs">
            <div className="flex items-center justify-between bg-[#131921] px-6 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-[#f0c14b] text-xs font-bold text-[#131921]">
                  1
                </span>
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Order Summary ({totalUnits} {totalUnits === 1 ? 'Item' : 'Items'})
                </h2>
              </div>
              <span className="text-xs text-stone-300">Seller: KC Garments</span>
            </div>

            <div className="divide-y divide-[#ece7dc] p-6">
              {activeItems.map((item) => {
                const disc = getDiscountPercent(
                  item.product.price,
                  item.product.originalPrice
                );
                return (
                  <div
                    key={item.key}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row"
                  >
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="h-32 w-24 shrink-0 overflow-hidden rounded-lg border border-[#e5e1d8] bg-[#ede8dd]"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="font-display text-lg font-semibold text-[#1a1a18] hover:text-[#a96f52]"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-[#6b6860]">
                            {item.product.fabric}
                          </p>
                        </div>
                        <span className="rounded bg-[#efeae0] px-2.5 py-1 text-[11px] font-semibold text-[#5a4e36]">
                          Delivery in 3–5 days
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#57544d]">
                        <span>
                          Size: <strong className="text-[#1a1a18]">{item.size}</strong>
                        </span>
                        <span>•</span>
                        <span>
                          Color: <strong className="text-[#1a1a18]">{item.color}</strong>
                        </span>
                      </div>

                      {/* Pricing Row */}
                      <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                        <span className="text-lg font-bold text-[#1a1a18]">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                        {item.product.originalPrice > item.product.price && (
                          <span className="text-xs text-[#928d82] line-through">
                            {formatINR(item.product.originalPrice * item.quantity)}
                          </span>
                        )}
                        {disc > 0 && (
                          <span className="text-xs font-bold text-[#2f5d2c]">
                            {disc}% Off
                          </span>
                        )}
                      </div>

                      {/* Quantity Controls right inside Checkout */}
                      <div className="mt-3 flex items-center gap-3">
                        <span className="text-xs font-semibold text-[#6b6860]">Qty:</span>
                        <div className="inline-flex items-center rounded-md border border-[#dcd7cc] bg-white">
                          <button
                            type="button"
                            onClick={() => {
                              if (isBuyNowMode) {
                                if (buyNowItem) {
                                  updateBuyNowQuantity(Math.max(1, item.quantity - 1));
                                } else {
                                  setUrlBuyNowQty((q) => Math.max(1, q - 1));
                                }
                              } else {
                                updateQuantity(item.key, Math.max(1, item.quantity - 1));
                              }
                            }}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#1a1a18] hover:bg-stone-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (isBuyNowMode) {
                                if (buyNowItem) {
                                  updateBuyNowQuantity(item.quantity + 1);
                                } else {
                                  setUrlBuyNowQty((q) => q + 1);
                                }
                              } else {
                                updateQuantity(item.key, item.quantity + 1);
                              }
                            }}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#1a1a18] hover:bg-stone-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. Customer & Delivery Address (Saved from Login, with Change option) */}
          <section className="overflow-hidden rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232f3e] px-6 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-[#f0c14b] text-xs font-bold text-[#131921]">
                  2
                </span>
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Delivery Address &amp; Contact
                </h2>
              </div>
              {user && (
                <button
                  type="button"
                  onClick={() => setEditingDelivery((v) => !v)}
                  className="rounded-md border border-[#f0c14b]/60 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#f0c14b] transition hover:bg-[#f0c14b] hover:text-[#131921]"
                >
                  {editingDelivery ? 'Cancel' : 'Change'}
                </button>
              )}
            </div>

            {!user ? (
              <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-[#1a1a18]">
                    Login to see your saved delivery details
                  </p>
                  <p className="mt-1 text-xs text-[#6b6860]">
                    Your name, mobile number, and address are saved when you create your account.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openAuthModal({ defaultMode: 'register' })}
                  className="shrink-0 rounded-md bg-[#1a1a18] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f0c14b] transition hover:bg-[#32322e]"
                >
                  Login / Create Account
                </button>
              </div>
            ) : !editingDelivery ? (
              <div className="space-y-3 p-6 text-sm">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  <p className="font-bold text-[#1a1a18]">{form.fullName}</p>
                  <p className="text-xs text-[#6b6860]">{form.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-[#4f4c45]">
                  <span>
                    Mobile: <strong className="text-[#1a1a18]">{form.phone || 'Not added'}</strong>
                  </span>
                  {form.altPhone && (
                    <span>
                      Alternative Number:{' '}
                      <strong className="text-[#1a1a18]">{form.altPhone}</strong>
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[#4f4c45]">
                  Address:{' '}
                  <strong className="text-[#1a1a18]">
                    {form.address
                      ? `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`
                      : 'Not added yet — click Change Address / Phone'}
                  </strong>
                </p>
              </div>
            ) : (
              <div className="space-y-4 p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      Alternative Number
                    </label>
                    <input
                      type="tel"
                      name="altPhone"
                      value={form.altPhone}
                      onChange={handleChange}
                      placeholder="Optional second number"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      Street Address / Flat / Landmark *
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Door No., Street Name, Area"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={form.city}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      required
                      value={form.state}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      required
                      pattern="[0-9]{6}"
                      title="Enter a valid 6-digit Indian PIN code"
                      value={form.pincode}
                      onChange={handleChange}
                      placeholder="621216"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingDelivery(false)}
                    className="rounded-md border border-[#d8d3c8] bg-white px-4 py-2 text-xs font-semibold text-[#4f4c45] hover:border-[#1a1a18]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateUserProfile({
                        email: form.email.trim().toLowerCase(),
                        phone: form.phone.trim(),
                        altPhone: form.altPhone.trim() || undefined,
                        address: form.address.trim(),
                        city: form.city.trim(),
                        state: form.state.trim(),
                        pincode: form.pincode.trim(),
                      });
                      setEditingDelivery(false);
                    }}
                    className="rounded-md bg-[#1a1a18] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#f0c14b] hover:bg-[#32322e]"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* 3. Payment Options */}
          <section className="overflow-hidden rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] shadow-xs">
            <div className="flex items-center gap-2.5 bg-[#232f3e] px-6 py-3.5 text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-[#f0c14b] text-xs font-bold text-[#131921]">
                3
              </span>
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Payment Options
              </h2>
            </div>

            <div className="space-y-3 p-6">
              <label
                className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition ${
                  paymentMethod === 'razorpay'
                    ? 'border-[#1a1a18] bg-white shadow-xs'
                    : 'border-[#dcd7cc] hover:border-[#8a857b]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'razorpay'}
                  onChange={() => setPaymentMethod('razorpay')}
                  className="mt-1 accent-[#1a1a18]"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#1a1a18]">
                      <CreditCard className="h-4 w-4 text-[#a96f52]" />
                      Razorpay Online Payment
                    </span>
                    <span className="rounded bg-[#e6efe5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2f5d2c]">
                      UPI • Cards • NetBanking
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6b6860]">
                    Pay easily with GPay, PhonePe, Paytm UPI, Cards, or NetBanking.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition ${
                  paymentMethod === 'cod'
                    ? 'border-[#1a1a18] bg-white shadow-xs'
                    : 'border-[#dcd7cc] hover:border-[#8a857b]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#1a1a18]"
                />
                <div className="flex-1">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#1a1a18]">
                    <Truck className="h-4 w-4 text-[#a96f52]" />
                    Cash on Delivery (COD)
                  </span>
                  <p className="mt-1 text-xs text-[#6b6860]">
                    Pay by cash or UPI when your order reaches your home.
                  </p>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: Flipkart-Style PRICE DETAILS Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 rounded-xl border border-[#e5e1d8] bg-[#fbfaf7] p-6 shadow-sm">
            <h2 className="border-b border-[#e5e1d8] pb-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#7a766d]">
              Price Details
            </h2>

            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex justify-between text-[#4f4c45]">
                <span>
                  Price ({totalUnits} {totalUnits === 1 ? 'item' : 'items'})
                </span>
                <span className="font-medium text-[#1a1a18]">
                  {formatINR(originalMrpTotal)}
                </span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-[#2f5d2c]">
                  <span>Discount</span>
                  <span className="font-semibold">− {formatINR(totalDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-[#4f4c45]">
                <span>Delivery Charges</span>
                {shippingCost === 0 ? (
                  <span className="font-semibold text-[#2f5d2c]">
                    <span className="mr-1.5 text-xs text-[#928d82] line-through">
                      ₹99
                    </span>
                    FREE
                  </span>
                ) : (
                  <span className="font-medium text-[#1a1a18]">
                    {formatINR(shippingCost)}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between border-y border-dashed border-[#d8d3c8] py-4 text-base font-bold text-[#1a1a18]">
                <span>Total Payable</span>
                <span className="text-xl">{formatINR(finalTotal)}</span>
              </div>
            </div>

            {totalDiscount > 0 && (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#e6efe5] px-3.5 py-2.5 text-xs font-bold text-[#2f5d2c]">
                <Tag className="h-4 w-4 shrink-0" />
                You will save {formatINR(totalDiscount)} on this order!
              </div>
            )}

            <button
              type="submit"
              disabled={processing}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-[#1a1a18] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#f0c14b] shadow-sm transition hover:bg-[#32322e] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {processing
                ? 'Processing...'
                : paymentMethod === 'razorpay'
                ? `Pay ${formatINR(finalTotal)} via Razorpay`
                : `Confirm Order (${formatINR(finalTotal)})`}
            </button>

            <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[11px] text-[#6b6860]">
              <ShieldCheck className="h-4 w-4 text-[#3f6a3c]" />
              Safe Payment • Original KC Garments
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-20 text-center text-sm text-[#6b6860]">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
