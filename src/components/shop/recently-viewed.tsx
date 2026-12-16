"use client";

import { useEffect } from "react";
import { getProduct, type Product } from "@/lib/catalog";
import { useShop } from "@/lib/store";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "./product-card";

/** Records a product view. Render once on the product page. */
export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    // Wait for the persisted history to load so this view isn't overwritten by rehydration.
    const mark = () => useShop.getState().markViewed(slug);
    if (useShop.persist.hasHydrated()) mark();
    else return useShop.persist.onFinishHydration(mark);
  }, [slug]);
  return null;
}

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const recent = useShop((s) => s.recent);
  const items = recent
    .filter((slug) => slug !== exclude)
    .map(getProduct)
    .filter((p): p is Product => !!p)
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Picked up where you left off" title="Recently viewed" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
