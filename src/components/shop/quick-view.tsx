"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { getProduct } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Stars } from "@/components/ui/stars";
import { AddToCart } from "./add-to-cart";

export function QuickView() {
  const slug = useShop((s) => s.quickView);
  const close = () => useShop.getState().setQuickView(null);
  const product = slug ? getProduct(slug) : undefined;

  useEffect(() => {
    if (!slug) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && useShop.getState().setQuickView(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [slug]);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[60] grid place-items-center p-4">
          <motion.div
            className="absolute inset-0 bg-brand-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-cream shadow-2xl md:grid-cols-2"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white shadow"
            >
              <X className="size-5" />
            </button>
            <div className="relative aspect-square bg-sand md:aspect-auto">
              <Image src={product.images[0]} alt={product.name} fill sizes="(min-width: 768px) 448px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-4 p-6 md:p-10">
              <h2 className="font-display text-3xl text-brand-950">{product.name}</h2>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Stars rating={product.rating} /> {product.rating} · {product.reviews} reviews
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-brand-900">{formatPrice(product.price)}</span>
                {product.oldPrice && <span className="text-muted line-through">{formatPrice(product.oldPrice)}</span>}
              </div>
              <p className="text-muted">{product.description}</p>
              <AddToCart product={product} onAdded={close} />
              <Link href={`/product/${product.slug}`} onClick={close} className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline">
                View full details →
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
