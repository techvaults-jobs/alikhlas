"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { cartTotals, orderMessage, useCartLines, useShop } from "@/lib/store";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const open = useShop((s) => s.cartOpen);
  const setOpen = useShop((s) => s.setCartOpen);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  const lines = useCartLines();
  const { subtotal, count, freeDelivery } = cartTotals(lines);
  const progress = Math.min(100, (subtotal / site.freeDeliveryThreshold) * 100);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-brand-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-2xl text-brand-950">Your cart ({count})</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close cart" className="rounded-full p-2 hover:bg-sand">
                <X className="size-5" />
              </button>
            </header>

            <div className="border-b border-line bg-brand-50 px-6 py-4 text-sm">
              <p className="flex items-center gap-2 font-medium text-brand-900">
                <Truck className="size-4" />
                {freeDelivery
                  ? "You've unlocked free delivery!"
                  : `Add ${formatPrice(site.freeDeliveryThreshold - subtotal)} more for free delivery`}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
                <motion.div className="h-full rounded-full bg-brand-600" animate={{ width: `${progress}%` }} />
              </div>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="grid size-20 place-items-center rounded-full bg-sand">
                  <ShoppingBag className="size-8 text-muted" />
                </div>
                <p className="text-muted">Your cart is empty.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="btn-primary">
                  Start shopping
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map(({ product, qty }) => (
                    <li key={product.slug} className="flex gap-4 py-5">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={product.images[0]} alt={product.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={() => setOpen(false)}
                            className="text-sm font-medium leading-snug hover:text-brand-700"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => remove(product.slug)}
                            aria-label={`Remove ${product.name}`}
                            className="text-muted hover:text-danger"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border border-line bg-white">
                            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(product.slug, qty - 1)} className="p-2">
                              <Minus className="size-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                            <button type="button" aria-label="Increase quantity" onClick={() => setQty(product.slug, qty + 1)} className="p-2">
                              <Plus className="size-3" />
                            </button>
                          </div>
                          <span className="font-semibold text-brand-900">{formatPrice(product.price * qty)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="space-y-3 border-t border-line bg-white px-6 py-5">
                  <div className="flex justify-between text-lg">
                    <span>Subtotal</span>
                    <span className="font-bold text-brand-900">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="text-xs text-muted">Delivery is confirmed with you on WhatsApp before payment.</p>
                  <a href={orderMessage(lines)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                    Order on WhatsApp
                  </a>
                  <Link href="/cart" onClick={() => setOpen(false)} className="btn-ghost w-full">
                    View full cart
                  </Link>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
