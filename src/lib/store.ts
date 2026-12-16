"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "./catalog";
import { site, whatsappLink } from "./site";
import { formatPrice } from "./utils";

type CartLine = { slug: string; qty: number };

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  cartOpen: boolean;
  quickView: string | null;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  setCartOpen: (open: boolean) => void;
  setQuickView: (slug: string | null) => void;
  markViewed: (slug: string) => void;
};

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      recent: [],
      cartOpen: false,
      quickView: null,
      add: (slug, qty = 1) =>
        set((s) => {
          const existing = s.cart.find((l) => l.slug === slug);
          const cart = existing
            ? s.cart.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l))
            : [...s.cart, { slug, qty }];
          return { cart };
        }),
      setQty: (slug, qty) =>
        set((s) => ({
          cart: qty <= 0 ? s.cart.filter((l) => l.slug !== slug) : s.cart.map((l) => (l.slug === slug ? { ...l, qty } : l)),
        })),
      remove: (slug) => set((s) => ({ cart: s.cart.filter((l) => l.slug !== slug) })),
      clear: () => set({ cart: [] }),
      toggleWish: (slug) =>
        set((s) => ({
          wishlist: s.wishlist.includes(slug) ? s.wishlist.filter((w) => w !== slug) : [...s.wishlist, slug],
        })),
      setCartOpen: (cartOpen) => set({ cartOpen }),
      setQuickView: (quickView) => set({ quickView }),
      markViewed: (slug) => set((s) => ({ recent: [slug, ...s.recent.filter((r) => r !== slug)].slice(0, 8) })),
    }),
    {
      name: "alikhlas-shop",
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist, recent: s.recent }),
      skipHydration: true,
    },
  ),
);

/** Lines joined with product data, dropping anything no longer in the catalogue. */
export function useCartLines() {
  const cart = useShop((s) => s.cart);
  return cart.flatMap((line) => {
    const product = getProduct(line.slug);
    return product ? [{ ...line, product }] : [];
  });
}

export function cartTotals(lines: ReturnType<typeof useCartLines>) {
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  return { subtotal, count, freeDelivery: subtotal >= site.freeDeliveryThreshold };
}

export function orderText(lines: ReturnType<typeof useCartLines>) {
  const { subtotal } = cartTotals(lines);
  const rows = lines.map((l) => `• ${l.product.name} × ${l.qty} — ${formatPrice(l.product.price * l.qty)}`);
  return [`Hello ${site.name}, I'd like to place an order:`, "", ...rows, "", `Subtotal: ${formatPrice(subtotal)}`].join("\n");
}

export function orderMessage(lines: ReturnType<typeof useCartLines>) {
  return whatsappLink(orderText(lines));
}
