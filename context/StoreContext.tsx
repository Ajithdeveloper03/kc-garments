'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '@/lib/products';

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
  hydrated: boolean;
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

const CART_KEY = 'kc_garments_cart_v1';
const BUYNOW_KEY = 'kc_garments_buynow_v1';
const WISHLIST_KEY = 'kc_garments_wishlist_v1';
const ORDERS_KEY = 'kc_garments_orders_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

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
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedBuyNow = localStorage.getItem(BUYNOW_KEY);
      if (savedBuyNow) setBuyNowItem(JSON.parse(savedBuyNow));

      const savedWishlist = localStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedOrders = localStorage.getItem(ORDERS_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));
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

  const isInWishlist = (productId: string) => wishlist.includes(productId);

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

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartOriginalTotal = cart.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const cartSavings = Math.max(0, cartOriginalTotal - cartSubtotal);
  const shippingCost = cartSubtotal === 0 || cartSubtotal >= 1499 ? 0 : 99;
  const cartTotal = cartSubtotal + shippingCost;

  return (
    <StoreContext.Provider
      value={{
        cart,
        buyNowItem,
        wishlist,
        orders,
        hydrated,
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
