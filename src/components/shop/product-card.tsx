"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog";
import { getCategory } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { cn, discountPercent, formatPrice } from "@/lib/utils";
import { Stars } from "@/components/ui/stars";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const add = useShop((s) => s.add);
  const toggleWish = useShop((s) => s.toggleWish);
  const setQuickView = useShop((s) => s.setQuickView);
  const wished = useShop((s) => s.wishlist.includes(product.slug));
  const off = discountPercent(product.price, product.oldPrice);

  function addToCart() {
    add(product.slug);
    toast.success(`${product.name} added to cart`, {
      action: { label: "View cart", onClick: () => useShop.getState().setCartOpen(true) },
    });
  }

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-110",
              !product.inStock && "grayscale-[60%]",
            )}
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {off > 0 && <span className="rounded-full bg-danger px-2.5 py-1 text-[11px] font-bold text-white">-{off}%</span>}
          {product.badge && (
            <span className="rounded-full bg-brand-900 px-2.5 py-1 text-[11px] font-semibold text-accent-400">{product.badge}</span>
          )}
          {!product.inStock && <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white">Sold out</span>}
        </div>

        <button
          type="button"
          onClick={() => toggleWish(product.slug)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110"
        >
          <Heart className={cn("size-4", wished ? "fill-danger text-danger" : "text-ink")} />
        </button>

        {/* Hover action bar (always visible on touch screens) */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-300 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={addToCart}
            disabled={!product.inStock}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-900 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShoppingBag className="size-4" />
            {product.inStock ? "Add to cart" : "Sold out"}
          </button>
          <button
            type="button"
            onClick={() => setQuickView(product.slug)}
            aria-label={`Quick view ${product.name}`}
            className="grid size-10 place-items-center rounded-full bg-white text-ink transition hover:bg-accent-400"
          >
            <Eye className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1.5 px-1">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-muted">
          {getCategory(product.category)?.name}
        </span>
        <h3 className="line-clamp-1 font-medium text-ink">
          <Link href={`/product/${product.slug}`} className="hover:text-brand-700">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center gap-2 text-xs text-muted">
          <Stars rating={product.rating} /> ({product.reviews})
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-brand-900">{formatPrice(product.price)}</span>
          {product.oldPrice && <span className="text-sm text-muted line-through">{formatPrice(product.oldPrice)}</span>}
        </div>
      </div>
    </article>
  );
}
