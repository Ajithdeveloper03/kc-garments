'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ArrowRight, User, Mail, Phone, MapPin, Edit3, LogOut } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/products';

export default function AccountPage() {
  const { orders, user, openAuthModal, updateUserProfile, logout, hydrated } = useStore();
  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    altPhone: '',
    address: '',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    pincode: '',
  });

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        phone: user.phone || '',
        altPhone: user.altPhone || '',
        address: user.address || '',
        city: user.city || 'Tiruchirappalli',
        state: user.state || 'Tamil Nadu',
        pincode: user.pincode || '',
      });
    }
  }, [user]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: profileForm.name.trim(),
      phone: profileForm.phone.trim(),
      altPhone: profileForm.altPhone.trim() || undefined,
      address: profileForm.address.trim(),
      city: profileForm.city.trim(),
      state: profileForm.state.trim(),
      pincode: profileForm.pincode.trim(),
    });
    setEditing(false);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center text-sm text-[#6b6860]">
        Loading account...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e5e1d8] pb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a96f52]">
            KC Garments Member
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#1a1a18] sm:text-4xl">
            My Profile &amp; Orders
          </h1>
        </div>
        {user && (
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-md border border-[#d8d3c8] bg-white px-4 py-2 text-xs font-semibold text-[#4f4c45] transition hover:border-[#1a1a18] hover:text-[#1a1a18]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        )}
      </div>

      {/* Profile Details Card */}
      <section className="mb-10 overflow-hidden rounded-2xl border border-[#e5e1d8] bg-[#fbfaf7] shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#131921] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <User className="h-4 w-4 text-[#f0c14b]" />
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Profile &amp; Saved Delivery Details
            </h2>
          </div>
          {user && (
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#f0c14b]/60 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#f0c14b] transition hover:bg-[#f0c14b] hover:text-[#131921]"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {editing ? 'Cancel' : 'Edit Details'}
            </button>
          )}
        </div>

        {!user ? (
          <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-base font-semibold text-[#1a1a18]">
                You are not logged in
              </p>
              <p className="mt-1 text-sm text-[#6b6860]">
                Login or create an account to see and manage your saved profile and delivery address.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openAuthModal()}
              className="shrink-0 rounded-md bg-[#1a1a18] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#f0c14b] transition hover:bg-[#32322e]"
            >
              Login / Create Account
            </button>
          </div>
        ) : !editing ? (
          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-[#a96f52]" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7a766d]">
                  Full Name
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[#1a1a18]">{user.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#a96f52]" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7a766d]">
                  Email Address
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[#1a1a18]">{user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#a96f52]" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7a766d]">
                  Mobile Number
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[#1a1a18]">
                  {user.phone || 'Not added'}
                </p>
                {user.altPhone && (
                  <p className="mt-0.5 text-xs text-[#6b6860]">
                    Alt: <strong className="text-[#1a1a18]">{user.altPhone}</strong>
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 sm:col-span-2 lg:col-span-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#a96f52]" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7a766d]">
                  Delivery Address
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[#1a1a18]">
                  {user.address
                    ? `${user.address}, ${user.city}, ${user.state} - ${user.pincode}`
                    : 'Not added yet — click Edit Details to add your address'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleProfileSave} className="space-y-4 p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  Alternative Number
                </label>
                <input
                  type="tel"
                  value={profileForm.altPhone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, altPhone: e.target.value }))}
                  placeholder="Optional second number"
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  title="Enter a valid 6-digit PIN code"
                  value={profileForm.pincode}
                  onChange={(e) => setProfileForm((p) => ({ ...p, pincode: e.target.value }))}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  Street Address / Flat / Landmark *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.address}
                  onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.city}
                  onChange={(e) => setProfileForm((p) => ({ ...p, city: e.target.value }))}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.state}
                  onChange={(e) => setProfileForm((p) => ({ ...p, state: e.target.value }))}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-md border border-[#d8d3c8] bg-white px-4 py-2 text-xs font-semibold text-[#4f4c45] hover:border-[#1a1a18]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#1a1a18] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f0c14b] hover:bg-[#32322e]"
              >
                Save Profile
              </button>
            </div>
          </form>
        )}
      </section>

      <h2 className="mb-5 font-display text-2xl font-semibold text-[#1a1a18]">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#e5e1d8] bg-[#fbfaf7] p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#efeae0] text-[#a96f52]">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-[#1a1a18]">
            No orders placed yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6b6860]">
            When you place an order, you can see your order details here.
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
