'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { placeOrder as apiPlaceOrder } from '@/lib/ordersApi';
import { saveOrder } from '@/lib/orders';

const CartContext = createContext(null);

export function CartProvider({ children, tableNumber }) {
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(null);

  const storageKey = tableNumber ? `restaurant_cart_table_${tableNumber}` : null;

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (_) {}
    }
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return;
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, storageKey]);

  const addItem = useCallback((item, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [...prev, { ...item, quantity }];
    });
  }, []);

  const removeItem = useCallback((itemId) => {
    setCart((prev) => prev.filter((c) => c.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId, delta) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === itemId ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    if (storageKey && typeof window !== 'undefined') {
      localStorage.removeItem(storageKey);
    }
  }, [storageKey]);

  const getTotal = useCallback(() => {
    return cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  }, [cart]);

  const TAX_RATE = 0.05;

  const placeOrder = useCallback(async () => {
    if (!tableNumber || cart.length === 0) return null;
    const subtotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + tax;
    const payload = {
      tableNumber: String(tableNumber),
      items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total,
    };
    let order = await apiPlaceOrder(payload);
    if (!order) order = saveOrder(payload);
    clearCart();
    setOrderPlaced({ tableNumber: String(tableNumber), orderId: order.id });
    return order;
  }, [tableNumber, cart, clearCart]);

  const dismissOrderSuccess = useCallback(() => setOrderPlaced(null), []);

  const value = {
    cart,
    tableNumber: tableNumber || null,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    placeOrder,
    orderPlaced,
    dismissOrderSuccess,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
