'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Product } from '@/lib/products';
import AuthModal from '@/components/AuthModal';

export interface UserAccount {
  name: string;
  email: string;
  phone: string;
  altPhone?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface StoredAccount extends UserAccount {
  password: string;
}

export interface CartItem {
  key: string; // productId::size::color
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: 'cod' | 'razorpay';
  paymentId?: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    altPhone?: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  status: 'Confirmed' | 'Processing' | 'Paid';
}

interface StoreContextValue {
  cart: CartItem[];
  buyNowItem: CartItem | null;
  wishlist: string[];
  orders: OrderRecord[];
  user: UserAccount | null;
  hydrated: boolean;
  openAuthModal: (options?: { reason?: string; onSuccess?: () => void; defaultMode?: 'login' | 'register' }) => void;
  requireAuth: (reason: string, action: () => void) => boolean;
  updateUserProfile: (updates: Partial<UserAccount>) => void;
  logout: () => void;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number, silent?: boolean) => void;
  startBuyNow: (product: Product, size?: string, color?: string, quantity?: number) => void;
  updateBuyNowQuantity: (quantity: number) => void;
  clearBuyNow: () => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateCartItemSize: (key: string, newSize: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (order: Omit<OrderRecord, 'id' | 'date'>, isBuyNow?: boolean) => OrderRecord;
  showNotice: (message: string) => void;
  cartCount: number;
  cartSubtotal: number;
  cartOriginalTotal: number;
  cartSavings: number;
  shippingCost: number;
  cartTotal: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'kc_garments_cart_v2';
const BUYNOW_KEY = 'kc_garments_buynow_v2';
const WISHLIST_KEY = 'kc_garments_wishlist_v2';
const ORDERS_KEY = 'kc_garments_orders_v2';
const USER_KEY = 'kc_garments_user_v2';
const ACCOUNTS_KEY = 'kc_garments_accounts_v2';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authReason, setAuthReason] = useState<string | undefined>(undefined);
  const [authDefaultMode, setAuthDefaultMode] = useState<'login' | 'register'>('login');
  const pendingActionRef = useRef<(() => void) | null>(null);

  const showNotice = (message: string) => {
    setNotice(message);
  };

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(t);
  }, [notice]);

  useEffect(() => {
    try {
      // Clear legacy v1 demo/old data so only new logins & orders are kept
      [
        'kc_garments_cart_v1',
        'kc_garments_buynow_v1',
        'kc_garments_wishlist_v1',
        'kc_garments_orders_v1',
        'kc_garments_user_v1',
        'kc_garments_accounts_v1',
      ].forEach((k) => localStorage.removeItem(k));

      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedBuyNow = localStorage.getItem(BUYNOW_KEY);
      if (savedBuyNow) setBuyNowItem(JSON.parse(savedBuyNow));

      const savedWishlist = localStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedOrders = localStorage.getItem(ORDERS_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedUser = localStorage.getItem(USER_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (buyNowItem) {
        localStorage.setItem(BUYNOW_KEY, JSON.stringify(buyNowItem));
      } else {
        localStorage.removeItem(BUYNOW_KEY);
      }
    } catch {
      // ignore
    }
  }, [buyNowItem, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders, hydrated]);

  const addToCart = (
    product: Product,
    size?: string,
    color?: string,
    quantity = 1,
    silent = false
  ) => {
    const selectedSize = size || product.sizes[0] || 'Free Size';
    const selectedColor = color || product.colors[0]?.name || 'Standard';
    const key = `${product.id}::${selectedSize}::${selectedColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      const next = existing
        ? prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...prev,
            {
              key,
              product,
              size: selectedSize,
              color: selectedColor,
              quantity,
            },
          ];
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    if (!silent) {
      showNotice(`Added ${product.name} (${selectedSize}) to cart`);
    }
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    showNotice('Item removed from cart');
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const updateCartItemSize = (key: string, newSize: string) => {
    setCart((prev) => {
      const target = prev.find((i) => i.key === key);
      if (!target || target.size === newSize) return prev;
      const newKey = `${target.product.id}::${newSize}::${target.color}`;
      const existingSameSize = prev.find((i) => i.key === newKey);
      if (existingSameSize) {
        return prev
          .filter((i) => i.key !== key)
          .map((i) =>
            i.key === newKey
              ? { ...i, quantity: i.quantity + target.quantity }
              : i
          );
      }
      return prev.map((i) =>
        i.key === key ? { ...i, key: newKey, size: newSize } : i
      );
    });
    showNotice(`Updated size to ${newSize}`);
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string, productName?: string) => {
    const runToggle = () => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showNotice(productName ? `Removed ${productName} from wishlist` : 'Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showNotice(productName ? `Saved ${productName} to wishlist` : 'Saved to wishlist');
        return [...prev, productId];
      });
    };

    if (!user) {
      openAuthModal({
        reason: 'Please login or create an account to save items to your wishlist.',
        onSuccess: runToggle,
      });
      return;
    }

    runToggle();
  };

  const isInWishlist = (productId: string) => Boolean(user) && wishlist.includes(productId);

  const startBuyNow = (
    product: Product,
    size?: string,
    color?: string,
    quantity = 1
  ) => {
    const selectedSize = size || product.sizes[0] || 'Free Size';
    const selectedColor = color || product.colors[0]?.name || 'Standard';
    const key = `${product.id}::${selectedSize}::${selectedColor}`;
    const item: CartItem = {
      key,
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
    };
    setBuyNowItem(item);
    try {
      localStorage.setItem(BUYNOW_KEY, JSON.stringify(item));
    } catch {
      // ignore
    }
  };

  const updateBuyNowQuantity = (quantity: number) => {
    if (quantity < 1) return;
    setBuyNowItem((prev) => (prev ? { ...prev, quantity } : null));
  };

  const clearBuyNow = () => {
    setBuyNowItem(null);
    try {
      localStorage.removeItem(BUYNOW_KEY);
    } catch {
      // ignore
    }
  };

  const placeOrder = (
    orderInput: Omit<OrderRecord, 'id' | 'date'>,
    isBuyNow = false
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `KC-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (isBuyNow) {
      clearBuyNow();
    } else {
      setCart([]);
    }
    return newOrder;
  };

  const openAuthModal = (options?: {
    reason?: string;
    onSuccess?: () => void;
    defaultMode?: 'login' | 'register';
  }) => {
    setAuthReason(options?.reason);
    setAuthDefaultMode(options?.defaultMode || 'login');
    pendingActionRef.current = options?.onSuccess || null;
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
    setAuthReason(undefined);
    pendingActionRef.current = null;
  };

  const completeAuth = (account: UserAccount, message: string) => {
    setUser(account);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
    const nextAction = pendingActionRef.current;
    setAuthModalOpen(false);
    setAuthReason(undefined);
    pendingActionRef.current = null;
    showNotice(message);
    if (nextAction) {
      nextAction();
    }
  };

  const handleLogin = (email: string, password: string) => {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      const accounts: StoredAccount[] = raw ? JSON.parse(raw) : [];
      const found = accounts.find((a) => a.email === email);
      if (!found) {
        return { ok: false, error: 'No account found with this email. Please create an account.' };
      }
      if (found.password !== password) {
        return { ok: false, error: 'Wrong password. Please try again.' };
      }
      completeAuth(
        {
          name: found.name,
          email: found.email,
          phone: found.phone || '',
          altPhone: found.altPhone || '',
          address: found.address || '',
          city: found.city || 'Tiruchirappalli',
          state: found.state || 'Tamil Nadu',
          pincode: found.pincode || '',
        },
        `Welcome back, ${found.name}!`
      );
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to sign in right now.' };
    }
  };

  const handleRegister = (
    data: {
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
  ) => {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      const accounts: StoredAccount[] = raw ? JSON.parse(raw) : [];
      if (accounts.some((a) => a.email === data.email)) {
        return { ok: false, error: 'An account with this email already exists. Please login.' };
      }
      const nextAccounts = [...accounts, data];
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(nextAccounts));
      const { password: _pw, ...profile } = data;
      completeAuth(profile, `Account created! Welcome, ${data.name}.`);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to create account right now.' };
    }
  };

  const updateUserProfile = (updates: Partial<UserAccount>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const oldEmail = prev.email;
      const updated: UserAccount = { ...prev, ...updates };
      try {
        localStorage.setItem(USER_KEY, JSON.stringify(updated));
        const raw = localStorage.getItem(ACCOUNTS_KEY);
        if (raw) {
          const accounts: StoredAccount[] = JSON.parse(raw);
          const next = accounts.map((a) =>
            a.email === oldEmail ? { ...a, ...updates } : a
          );
          localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(next));
        }
      } catch {
        // ignore
      }
      return updated;
    });
    showNotice('Delivery details updated');
  };

  const requireAuth = (reason: string, action: () => void) => {
    if (user) {
      action();
      return true;
    }
    openAuthModal({ reason, onSuccess: action });
    return false;
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      // ignore
    }
    showNotice('You have been logged out');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartOriginalTotal = cart.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const cartSavings = Math.max(0, cartOriginalTotal - cartSubtotal);
  const shippingCost = cartSubtotal === 0 || cartSubtotal >= 1499 ? 0 : 99;
  const cartTotal = cartSubtotal + shippingCost;

  const visibleOrders = user
    ? orders.filter((o) => o.customer.email.toLowerCase() === user.email.toLowerCase())
    : [];

  const visibleWishlist = user ? wishlist : [];

  return (
    <StoreContext.Provider
      value={{
        cart,
        buyNowItem,
        wishlist: visibleWishlist,
        orders: visibleOrders,
        user,
        hydrated,
        openAuthModal,
        requireAuth,
        updateUserProfile,
        logout,
        addToCart,
        startBuyNow,
        updateBuyNowQuantity,
        clearBuyNow,
        removeFromCart,
        updateQuantity,
        updateCartItemSize,
        clearCart,
        toggleWishlist,
        isInWishlist,
        placeOrder,
        showNotice,
        cartCount,
        cartSubtotal,
        cartOriginalTotal,
        cartSavings,
        shippingCost,
        cartTotal,
      }}
    >
      {children}
      <AuthModal
        isOpen={authModalOpen}
        reason={authReason}
        initialMode={authDefaultMode}
        onClose={closeAuthModal}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
      {notice && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#131921] px-4 py-3 text-xs font-semibold text-[#f0c14b] shadow-xl">
          {notice}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
