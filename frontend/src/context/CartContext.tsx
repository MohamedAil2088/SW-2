'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface CartItem {
  productId: string;
  title: string;
  imageUrl?: string;
  price: number;
  quantity: number;
}

export interface Cart {
  id?: string;
  userId?: string;
  items: CartItem[];
  totalPrice: number;
}

interface CartContextType {
  cart: Cart | null;
  loading: boolean;
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const GATEWAY_URL = 'http://127.0.0.1:8080';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const fetchCart = async (retries = 15, delay = 2000) => {
    if (!user) {
      setCart({ items: [], totalPrice: 0 });
      return;
    }
    try {
      if (retries === 15) setLoading(true);
      const res = await fetch(`${GATEWAY_URL}/api/cart/${user.username}`);
      if (res.ok) {
        setCart(await res.json());
      } else if (res.status === 503) {
        throw new Error('Service Unavailable');
      } else {
        setCart({ items: [], totalPrice: 0 });
      }
    } catch (err) {
      if (retries > 0) {
        console.warn(`Failed to fetch cart. Retrying in ${delay/1000}s...`);
        setTimeout(() => fetchCart(retries - 1, delay), delay);
      } else {
        console.error("Failed to fetch cart after multiple attempts", err);
      }
    } finally {
      if (retries === 0 || cart?.items) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (item: CartItem) => {
    if (!user) {
      alert('الرجاء تسجيل الدخول أولاً لإضافة منتجات إلى السلة');
      return;
    }
    try {
      const res = await fetch(`${GATEWAY_URL}/api/cart/${user.username}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });
      if (res.ok) {
        setIsCartOpen(true);
        fetchCart();
      }
    } catch (err) {
      console.error("Failed to add to cart", err);
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!user) return;
    try {
      const res = await fetch(`${GATEWAY_URL}/api/cart/${user.username}/remove/${productId}`, { method: 'DELETE' });
      if (res.ok) fetchCart();
    } catch (err) {
      console.error("Failed to remove from cart", err);
    }
  };

  const clearCart = async () => {
    if (!user) return;
    try {
      const res = await fetch(`${GATEWAY_URL}/api/cart/${user.username}/clear`, { method: 'DELETE' });
      if (res.ok) fetchCart();
    } catch (err) {
      console.error("Failed to clear cart", err);
    }
  };

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, removeFromCart, clearCart, isCartOpen, setIsCartOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
