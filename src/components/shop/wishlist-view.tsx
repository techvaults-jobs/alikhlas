"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { getProduct, type Product } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { ProductCard } from "./product-card";

export function WishlistView() {
  const wishlist = useShop((s) => s.wishlist);
  const items = wishlist.map(getProduct).filter((p): p is Product => !!p);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <div className="grid size-24 place-items-center rounded-full bg-sand">
          <Heart className="size-10 text-muted" />
        </div>
        <h2 className="font-display text-3xl">Nothing saved yet</h2>
        <p className="text-muted">Tap the heart on any product to save it here.</p>
        <Link href="/shop" className="btn-primary">
          Explore products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
