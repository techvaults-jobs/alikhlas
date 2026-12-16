"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { PackageSearch, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, products, type CategorySlug } from "@/lib/catalog";
import { ProductCard } from "./product-card";

const sorts = {
  featured: "Featured",
  deals: "Biggest discounts",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
} as const;
type Sort = keyof typeof sorts;

const priceBands = [
  { id: "all", label: "Any price", min: 0, max: Infinity },
  { id: "u20", label: "Under ₦20,000", min: 0, max: 20000 },
  { id: "20-100", label: "₦20,000 – ₦100,000", min: 20000, max: 100000 },
  { id: "100-400", label: "₦100,000 – ₦400,000", min: 100000, max: 400000 },
  { id: "o400", label: "Above ₦400,000", min: 400000, max: Infinity },
];

export function ProductBrowser({ lockedCategory }: { lockedCategory?: CategorySlug }) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) in sorts ? (params.get("sort") as Sort) : "featured");
  const [cats, setCats] = useState<CategorySlug[]>(lockedCategory ? [lockedCategory] : []);
  const [band, setBand] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const { min, max } = priceBands.find((b) => b.id === band)!;
    const list = products.filter(
      (p) =>
        (cats.length === 0 || cats.includes(p.category)) &&
        p.price >= min &&
        p.price < max &&
        (!inStockOnly || p.inStock) &&
        (!q || `${p.name} ${p.short} ${p.category}`.toLowerCase().includes(q)),
    );
    const savings = (p: (typeof products)[number]) => (p.oldPrice ? (p.oldPrice - p.price) / p.oldPrice : 0);
    const sorters: Record<Sort, (a: (typeof list)[number], b: (typeof list)[number]) => number> = {
      featured: (a, b) => Number(!!b.featured) - Number(!!a.featured),
      deals: (a, b) => savings(b) - savings(a),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };
    return [...list].sort(sorters[sort]);
  }, [query, sort, cats, band, inStockOnly]);

  const activeCount = (lockedCategory ? 0 : cats.length) + (band !== "all" ? 1 : 0) + (inStockOnly ? 1 : 0);

  function reset() {
    setCats(lockedCategory ? [lockedCategory] : []);
    setBand("all");
    setInStockOnly(false);
    setQuery("");
  }

  const filters = (
    <div className="space-y-8">
      {!lockedCategory && (
        <fieldset>
          <legend className="mb-4 font-display text-lg">Category</legend>
          <div className="space-y-2.5">
            {categories.map((c) => (
              <label key={c.slug} className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={cats.includes(c.slug)}
                  onChange={() => setCats((cur) => (cur.includes(c.slug) ? cur.filter((x) => x !== c.slug) : [...cur, c.slug]))}
                  className="size-4 accent-brand-700"
                />
                <span className="flex-1">{c.name}</span>
                <span className="text-xs text-muted">{products.filter((p) => p.category === c.slug).length}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className="mb-4 font-display text-lg">Price</legend>
        <div className="space-y-2.5">
          {priceBands.map((b) => (
            <label key={b.id} className="flex cursor-pointer items-center gap-3 text-sm">
              <input type="radio" name="price" checked={band === b.id} onChange={() => setBand(b.id)} className="size-4 accent-brand-700" />
              {b.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-4 font-display text-lg">Availability</legend>
        <label className="flex cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="size-4 accent-brand-700" />
          In stock only
        </label>
      </fieldset>
      {activeCount > 0 && (
        <button type="button" onClick={reset} className="text-sm font-semibold text-danger hover:underline">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-32">{filters}</div>
      </aside>

      <div>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 flex-1 basis-60">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="input rounded-full pl-11"
            />
          </div>
          <button type="button" onClick={() => setFiltersOpen(true)} className="btn-ghost py-2.5 lg:hidden">
            <SlidersHorizontal className="size-4" /> Filters {activeCount > 0 && `(${activeCount})`}
          </button>
          <label htmlFor="sort" className="sr-only">
            Sort by
          </label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input w-auto rounded-full pr-10">
            {Object.entries(sorts).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <p className="mb-6 text-sm text-muted" aria-live="polite">
          Showing <strong className="text-ink">{results.length}</strong> {results.length === 1 ? "product" : "products"}
          {query && (
            <>
              {" "}
              for “<strong className="text-ink">{query}</strong>”
            </>
          )}
        </p>

        {results.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line py-20 text-center">
            <PackageSearch className="size-12 text-muted" />
            <p className="font-display text-2xl">No products match</p>
            <p className="max-w-sm text-sm text-muted">Try a different search or clear your filters — or ask us on WhatsApp, we may have it in store.</p>
            <button type="button" onClick={reset} className="btn-primary mt-2">
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard product={p} priority={i < 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {filtersOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div className="absolute inset-0 bg-brand-950/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setFiltersOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-cream p-6"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-2xl">Filters</h2>
                <button type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} className="p-2">
                  <X className="size-5" />
                </button>
              </div>
              {filters}
              <button type="button" onClick={() => setFiltersOpen(false)} className="btn-primary mt-8 w-full">
                Show {results.length} results
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
