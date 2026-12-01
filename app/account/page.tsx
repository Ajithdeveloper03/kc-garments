'use client';

import React from 'react';
import Link from 'next/link';
import { Package, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/products';

export default function AccountPage() {
  const { orders, hydrated } = useStore();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center text-sm text-[#6b6860]">
        Loading account...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="mb-8 border-b border-[#e5e1d8] pb-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
          KC Garments Member
        </span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-[#1a1a18] sm:text-4xl">
          Account &amp; Orders
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#e5e1d8] bg-[#fbfaf7] p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#efeae0] text-[#a96f52]">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-[#1a1a18]">
            No orders placed yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6b6860]">
            Once you place an order with Kumaran Shirts, your order details and tracking
            summary will appear right here.
          </p>
          <Link
            href="/mens"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1a1a18] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#f0c14b]"
          >
            Start Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden rounded-xl border border-[#e5e1d8] bg-[#fbfaf7]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ece7dc] bg-[#efeae0]/70 px-6 py-4 text-xs">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <span className="block uppercase tracking-wider text-[#7a766d]">
                      Order ID
                    </span>
                    <strong className="text-sm text-[#1a1a18]">{order.id}</strong>
                  </div>
                  <div>
                    <span className="block uppercase tracking-wider text-[#7a766d]">
                      Date
                    </span>
                    <strong className="text-sm text-[#1a1a18]">
                      {new Date(order.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </strong>
                  </div>
                  <div>
                    <span className="block uppercase tracking-wider text-[#7a766d]">
                      Total
                    </span>
                    <strong className="text-sm text-[#1a1a18]">
                      {formatINR(order.total)}
                    </strong>
                  </div>
                </div>
                <span className="rounded-full bg-[#e6efe5] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2f5d2c]">
                  {order.status} • {order.paymentMethod === 'razorpay' ? 'Razorpay' : 'COD'}
                </span>
              </div>

              <div className="divide-y divide-[#ece7dc] p-6">
                {order.items.map((item) => (
                  <div key={item.key} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-16 w-12 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="font-display text-base font-semibold text-[#1a1a18] hover:text-[#a96f52]"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-[#6b6860]">
                        Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#1a1a18]">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
