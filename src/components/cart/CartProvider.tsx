"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { priceOf, products, type Product } from "@/data/products";

// One line per product + size. key = "<slug>|<size>".
export type CartItem = { key: string; product: Product; size?: string; qty: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: Product, qty?: number, size?: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  hydrated: boolean;
};

// The cart is kept in the browser, so it survives a reload or a closed tab.
const STORE = "infuse-cart";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const loaded = useRef(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "[]") as { slug: string; size?: string; qty: number }[];
      const restored = saved.flatMap(({ slug, size, qty }) => {
        const product = products.find((p) => p.slug === slug);
        return product && qty > 0 ? [{ key: `${slug}|${size ?? ""}`, product, size, qty }] : [];
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage after mount
      if (restored.length) setItems(restored);
    } catch {}
    loaded.current = true;
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(items.map(({ product, size, qty }) => ({ slug: product.slug, size, qty }))));
    } catch {}
  }, [items]);

  const add = useCallback((product: Product, qty = 1, size = product.sizes?.[0]?.label) => {
    const key = `${product.slug}|${size ?? ""}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { key, product, size, qty }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i)),
    );
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + (priceOf(i.product, i.size) ?? 0) * i.qty, 0),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQty,
      clear: () => setItems([]),
      hydrated,
    }),
    [items, isOpen, add, setQty, hydrated],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
