import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { RESTAURANT_INFO } from '../data/menuData';
import type { CartItem, MenuItem } from '../types';

interface ToastState {
  id: number;
  message: string;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (
    menuItem: MenuItem,
    quantity?: number,
    removedIngredients?: string[],
    specialNotes?: string
  ) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  toast: ToastState | null;
  dismissToast: () => void;
  lastAddedAt: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [lastAddedAt, setLastAddedAt] = useState(0);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2800);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (
      menuItem: MenuItem,
      quantity = 1,
      removedIngredients: string[] = [],
      specialNotes = ''
    ) => {
      const normalizedRemoved = [...removedIngredients].sort();
      const normalizedNotes = specialNotes.trim();

      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (entry) =>
            entry.menuItem.id === menuItem.id &&
            entry.specialNotes === normalizedNotes &&
            entry.removedIngredients.length === normalizedRemoved.length &&
            entry.removedIngredients.every((val, idx) => val === normalizedRemoved[idx])
        );

        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }

        const newItem: CartItem = {
          cartItemId: `${menuItem.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          menuItem,
          quantity,
          removedIngredients: normalizedRemoved,
          specialNotes: normalizedNotes,
        };
        return [...prev, newItem];
      });

      setLastAddedAt(Date.now());
      showToast(`Added ${quantity}x ${menuItem.name} to your order`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0),
    [items]
  );

  // Flat 100 ETB placeholder delivery fee whenever items are in the cart
  const deliveryFee = items.length > 0 ? RESTAURANT_INFO.directDeliveryFee : 0;

  const grandTotal = subtotal + deliveryFee;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      subtotal,
      deliveryFee,
      grandTotal,
      toast,
      dismissToast,
      lastAddedAt,
    }),
    [
      items,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      subtotal,
      deliveryFee,
      grandTotal,
      toast,
      dismissToast,
      lastAddedAt,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
