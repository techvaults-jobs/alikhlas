"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

/** Slides up once the main buy box (#buy-box) scrolls out of view. */
export function StickyBuyBar({ product }: { product: Product }) {
  const [show, setShow] = useState(false);
  const add = useShop((s) => s.add);

  useEffect(() => {
    const target = document.getElementById("buy-box");
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 shadow-[0_-10px_30px_-10px_rgb(0_0_0/0.15)] backdrop-blur"
        >
          <div className="container-x flex items-center gap-4 py-3 pr-24">
            <div className="relative hidden size-12 shrink-0 overflow-hidden rounded-xl bg-sand sm:block">
              <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{product.name}</p>
              <p className="font-bold text-brand-900">{formatPrice(product.price)}</p>
            </div>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                add(product.slug);
                toast.success(`${product.name} added to cart`);
                useShop.getState().setCartOpen(true);
              }}
              className="btn-primary shrink-0"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">{product.inStock ? "Add to cart" : "Sold out"}</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
