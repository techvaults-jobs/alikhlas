"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/shop/product-card";
import { SectionHeading } from "@/components/ui/section-heading";

const tabs = [
  { id: "featured", label: "Featured", pick: () => products.filter((p) => p.featured) },
  { id: "new", label: "New arrivals", pick: () => products.filter((p) => p.badge === "New") },
  { id: "best", label: "Bestsellers", pick: () => [...products].sort((a, b) => b.reviews - a.reviews) },
  { id: "sale", label: "On sale", pick: () => products.filter((p) => p.oldPrice) },
] as const;

export function ProductTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("featured");
  const list = tabs.find((t) => t.id === active)!.pick().slice(0, 8);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Handpicked for you"
          title="Trending at Al-Ikhlas"
          intro="Our most-loved pieces this week across every department."
        />
        <div role="tablist" aria-label="Product collections" className="mx-auto -mt-4 mb-12 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-sand p-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active === t.id}
              onClick={() => setActive(t.id)}
              className={cn(
                "relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                active === t.id ? "text-white" : "text-muted hover:text-ink",
              )}
            >
              {active === t.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-brand-800" transition={{ type: "spring", damping: 25, stiffness: 300 }} />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
          >
            {list.map((p) => (
              <motion.div
                key={p.slug}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
