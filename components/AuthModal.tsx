'use client';

import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, MapPin, Phone, User, X } from 'lucide-react';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  altPhone?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface AuthModalProps {
  isOpen: boolean;
  reason?: string;
  initialMode?: 'login' | 'register';
  onClose: () => void;
  onLogin: (email: string, password: string) => { ok: boolean; error?: string };
  onRegister: (data: RegisterPayload) => { ok: boolean; error?: string };
}

export default function AuthModal({
  isOpen,
  reason,
  initialMode = 'login',
  onClose,
  onLogin,
  onRegister,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Tiruchirappalli');
  const [stateName, setStateName] = useState('Tamil Nadu');
  const [pincode, setPincode] = useState('');
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError('');
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!phone.trim()) {
        setError('Please enter your mobile number.');
        return;
      }
      if (!address.trim() || !city.trim() || !stateName.trim() || !/^[0-9]{6}$/.test(pincode.trim())) {
        setError('Please enter your full address and a valid 6-digit PIN code.');
        return;
      }
      if (password.length < 4) {
        setError('Password must be at least 4 characters.');
        return;
      }
      const res = onRegister({
        name: name.trim(),
        email: cleanEmail,
        password,
        phone: phone.trim(),
        altPhone: altPhone.trim() || undefined,
        address: address.trim(),
        city: city.trim(),
        state: stateName.trim(),
        pincode: pincode.trim(),
      });
      if (!res.ok) {
        setError(res.error || 'Could not create account.');
      }
    } else {
      if (!password) {
        setError('Please enter your password.');
        return;
      }
      const res = onLogin(cleanEmail, password);
      if (!res.ok) {
        setError(res.error || 'Login failed.');
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Account Login and Registration"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#e5e1d8] bg-[#fbfaf7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between bg-[#131921] px-6 py-4 text-white">
          <div>
            <p className="font-display text-lg font-bold">
              <span className="text-white">KC </span>
              <span className="text-[#f0c14b]">Garments</span>
            </p>
            <p className="text-[11px] text-stone-300">
              {mode === 'login'
                ? 'Sign in to your account'
                : 'Create account & save delivery details'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login window"
            className="rounded-full p-1.5 text-stone-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Reason banner */}
        {reason && (
          <div className="shrink-0 border-b border-[#fed7aa] bg-[#fff7ed] px-6 py-2.5 text-xs font-medium text-[#9a3412]">
            {reason}
          </div>
        )}

        {/* Tabs */}
        <div className="grid shrink-0 grid-cols-2 border-b border-[#e5e1d8] bg-[#f3f0e8]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-3 text-xs font-bold uppercase tracking-wider transition ${
              mode === 'login'
                ? 'border-b-2 border-[#1a1a18] bg-[#fbfaf7] text-[#1a1a18]'
                : 'text-[#6b6860] hover:text-[#1a1a18]'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-3 text-xs font-bold uppercase tracking-wider transition ${
              mode === 'register'
                ? 'border-b-2 border-[#1a1a18] bg-[#fbfaf7] text-[#1a1a18]'
                : 'text-[#6b6860] hover:text-[#1a1a18]'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6">
          <div className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a857b]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ajith Kumar"
                    className="w-full rounded-md border border-[#d8d3c8] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a857b]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[#d8d3c8] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a857b]" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-md border border-[#d8d3c8] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      Alternative Number
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a857b]" />
                      <input
                        type="tel"
                        value={altPhone}
                        onChange={(e) => setAltPhone(e.target.value)}
                        placeholder="Optional second number"
                        className="w-full rounded-md border border-[#d8d3c8] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                    Street Address / Flat / Landmark *
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a857b]" />
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Door No., Street Name, Area"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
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
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="621216"
                      className="w-full rounded-md border border-[#d8d3c8] bg-white px-3 py-2.5 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#57544d]">
                Password *
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a857b]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'Create a password' : 'Enter your password'}
                  className="w-full rounded-md border border-[#d8d3c8] bg-white py-2.5 pl-9 pr-10 text-sm text-[#1a1a18] focus:border-[#1a1a18] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#6b6860] transition hover:text-[#1a1a18]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-md bg-[#1a1a18] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#f0c14b] transition hover:bg-[#32322e]"
            >
              {mode === 'login' ? 'Login' : 'Create Account & Save Details'}
            </button>

            <p className="text-center text-xs text-[#6b6860]">
              {mode === 'login' ? (
                <>
                  New to KC Garments?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setError('');
                    }}
                    className="font-bold text-[#1a1a18] underline hover:text-[#ea580c]"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError('');
                    }}
                    className="font-bold text-[#1a1a18] underline hover:text-[#ea580c]"
                  >
                    Login here
                  </button>
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
