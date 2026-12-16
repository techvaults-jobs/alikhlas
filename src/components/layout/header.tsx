"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Heart, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { categories, products } from "@/lib/catalog";
import { nav, site } from "@/lib/site";
import { cartTotals, useCartLines, useShop } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { CategoryIcon } from "@/components/ui/category-icon";

const announcements = [
  `Free delivery on orders above ${formatPrice(site.freeDeliveryThreshold)}`,
  "Order easily on WhatsApp — we confirm before you pay",
  "Wholesale & bulk pricing available for resellers",
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const { scrollY } = useScroll();

  const { count } = cartTotals(useCartLines());
  const wishCount = useShop((s) => s.wishlist.length);
  const setCartOpen = useShop((s) => s.setCartOpen);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    // Hide on scroll down, reveal on scroll up — keeps the content in focus.
    setHidden(y > 400 && y > prev && !megaOpen);
  });

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % announcements.length), 4000);
    return () => clearInterval(id);
  }, []);

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchOpen(false);
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* Utility bar */}
        <div className="bg-brand-950 text-xs text-brand-100">
          <div className="container-x flex h-9 items-center justify-between gap-4">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden items-center gap-1.5 hover:text-accent-400 sm:flex">
              <Phone className="size-3.5" /> {site.phone}
            </a>
            <div className="relative h-4 flex-1 overflow-hidden text-center sm:max-w-md">
              <AnimatePresence mode="wait">
                <motion.p
                  key={tick}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 truncate"
                >
                  {announcements[tick]}
                </motion.p>
              </AnimatePresence>
            </div>
            <span className="hidden sm:block">{site.hours}</span>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            "border-b transition-all duration-300",
            scrolled ? "border-line bg-cream/90 shadow-sm backdrop-blur-xl" : "border-transparent bg-cream",
          )}
        >
          <div className="container-x flex h-18 items-center gap-6">
            <button type="button" className="-ml-2 p-2 lg:hidden" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
              <Menu className="size-6" />
            </button>
            <Logo />

            <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main">
              <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                <button
                  type="button"
                  aria-expanded={megaOpen}
                  onClick={() => setMegaOpen((o) => !o)}
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium hover:bg-sand"
                >
                  Categories <ChevronDown className={cn("size-4 transition-transform", megaOpen && "rotate-180")} />
                </button>
                <MegaMenu open={megaOpen} />
              </div>
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition hover:bg-sand",
                    pathname === item.href && "text-brand-700",
                  )}
                >
                  {item.label}
                  {pathname === item.href && (
                    <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent-500" />
                  )}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-1">
              <IconButton label="Search" onClick={() => setSearchOpen(true)}>
                <Search className="size-5" />
              </IconButton>
              <Link href="/wishlist" aria-label="Wishlist" className="relative hidden rounded-full p-2.5 hover:bg-sand sm:block">
                <Heart className="size-5" />
                <Badge count={wishCount} />
              </Link>
              <IconButton label="Open cart" onClick={() => setCartOpen(true)}>
                <ShoppingBag className="size-5" />
                <Badge count={count} />
              </IconButton>
            </div>
          </div>
        </div>
      </motion.header>
      {/* Spacer for the fixed header */}
      <div className="h-[calc(2.25rem+4.5rem)]" aria-hidden />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="relative rounded-full p-2.5 hover:bg-sand">
      {children}
    </button>
  );
}

function Badge({ count }: { count: number }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-accent-500 px-1 text-[10px] font-bold text-brand-950"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function MegaMenu({ open }: { open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 top-full w-[760px] pt-3"
        >
          <div className="grid grid-cols-[1fr_240px] gap-6 rounded-3xl border border-line bg-white p-6 shadow-2xl shadow-brand-950/10">
            <ul className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-brand-50">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-brand-800 transition group-hover:bg-brand-800 group-hover:text-accent-400">
                      <CategoryIcon name={c.icon} className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">{c.name}</span>
                      <span className="block text-xs text-muted">{c.blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/shop?sort=deals" className="group relative overflow-hidden rounded-2xl">
              <Image
                src={categories[2].image}
                alt=""
                fill
                sizes="240px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent" />
              <span className="absolute inset-x-4 bottom-4 text-white">
                <span className="text-xs font-semibold uppercase tracking-widest text-accent-400">This week</span>
                <span className="mt-1 block font-display text-2xl leading-tight">Up to 25% off appliances</span>
              </span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <AnimatePresence>{open && <SearchPanel onClose={onClose} />}</AnimatePresence>;
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const matches = term
    ? products.filter((p) => `${p.name} ${p.short} ${p.category}`.toLowerCase().includes(term)).slice(0, 5)
    : [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] overflow-y-auto bg-brand-950/70 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.form
        role="search"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onClose();
          router.push(term ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
        }}
        className="container-x mt-24 max-w-3xl pb-10"
      >
        <label htmlFor="site-search" className="sr-only">
          Search products
        </label>
        <div className="flex items-center gap-3 rounded-full bg-white p-2 pl-6 shadow-2xl">
          <Search className="size-5 text-muted" />
          <input
            id="site-search"
            name="q"
            autoFocus
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search fashion, pots, fridges, rice…"
            className="min-w-0 flex-1 bg-transparent py-3 text-lg outline-none"
          />
          <button type="submit" className="btn-primary">
            Search
          </button>
        </div>

        {term && (
          <div className="mt-3 overflow-hidden rounded-3xl bg-white shadow-2xl">
            {matches.length === 0 ? (
              <p className="p-6 text-sm text-muted">No quick matches — press Search to see everything related to “{q}”.</p>
            ) : (
              <ul className="divide-y divide-line">
                {matches.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} onClick={onClose} className="flex items-center gap-4 p-4 transition hover:bg-brand-50">
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={p.images[0]} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{p.name}</span>
                        <span className="block truncate text-xs text-muted">{p.short}</span>
                      </span>
                      <span className="font-semibold text-brand-900">{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              onClick={onClose}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </motion.form>
    </motion.div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <motion.div
            className="absolute inset-0 bg-brand-950/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.nav
            aria-label="Mobile"
            className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-cream"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex items-center justify-between border-b border-line p-5">
              <Logo />
              <button type="button" aria-label="Close menu" onClick={onClose} className="p-2">
                <X className="size-6" />
              </button>
            </div>
            <ul className="p-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-xl px-4 py-3 font-display text-xl hover:bg-sand">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/wishlist" className="block rounded-xl px-4 py-3 font-display text-xl hover:bg-sand">
                  Wishlist
                </Link>
              </li>
            </ul>
            <p className="px-7 pt-2 text-xs font-semibold uppercase tracking-widest text-muted">Shop by category</p>
            <ul className="grid grid-cols-2 gap-2 p-4">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center text-sm font-medium">
                    <CategoryIcon name={c.icon} className="size-6 text-brand-700" />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
