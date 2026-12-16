"use client";

import { useState } from "react";
import { Heart, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { whatsappLink } from "@/lib/site";
import { cn, formatPrice } from "@/lib/utils";

export function AddToCart({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const [qty, setQty] = useState(1);
  const add = useShop((s) => s.add);
  const toggleWish = useShop((s) => s.toggleWish);
  const wished = useShop((s) => s.wishlist.includes(product.slug));

  function handleAdd() {
    add(product.slug, qty);
    toast.success(`${qty} × ${product.name} added to cart`);
    onAdded?.();
    useShop.getState().setCartOpen(true);
  }

  const enquiry = whatsappLink(
    `Hello, I'm interested in ${product.name} (${formatPrice(product.price)}) × ${qty}. Is it available?`,
  );

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex items-center rounded-full border border-line bg-white">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">
            {qty}
          </span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="p-3">
            <Plus className="size-4" />
          </button>
        </div>
        <button type="button" onClick={handleAdd} disabled={!product.inStock} className="btn-primary flex-1">
          <ShoppingBag className="size-4" />
          {product.inStock ? "Add to cart" : "Sold out"}
        </button>
        <button
          type="button"
          onClick={() => toggleWish(product.slug)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-white transition hover:border-danger"
        >
          <Heart className={cn("size-5", wished && "fill-danger text-danger")} />
        </button>
      </div>
      <a href={enquiry} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-white hover:brightness-95">
        <MessageCircle className="size-4" />
        {product.inStock ? "Ask about this on WhatsApp" : "Notify me on WhatsApp"}
      </a>
    </div>
  );
}
