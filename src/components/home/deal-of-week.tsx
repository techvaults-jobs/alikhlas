"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Flame } from "lucide-react";
import { getProduct } from "@/lib/catalog";
import { discountPercent, formatPrice } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const DEAL_SLUG = "retro-refrigerator";

/** Counts down to the coming Sunday 23:59:59 — deals reset weekly. */
function useCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = new Date();
    end.setDate(end.getDate() + ((7 - end.getDay()) % 7));
    end.setHours(23, 59, 59, 999);
    const update = () => setLeft(Math.max(0, end.getTime() - Date.now()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  if (left === null) return null;
  const s = Math.floor(left / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), mins: Math.floor((s % 3600) / 60), secs: s % 60 };
}

export function DealOfWeek() {
  const product = getProduct(DEAL_SLUG)!;
  const t = useCountdown();
  const off = discountPercent(product.price, product.oldPrice);
  const sold = 68; // TODO: wire to real stock levels

  return (
    <section className="container-x py-20 md:py-28">
      <Reveal className="relative grid overflow-hidden rounded-[2rem] bg-brand-900 text-white lg:grid-cols-2">
        <div className="pointer-events-none absolute -left-20 -top-20 size-80 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-center gap-6 p-8 md:p-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-danger px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            <Flame className="size-4" /> Deal of the week
          </span>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">{product.name}</h2>
          <p className="max-w-md text-brand-100/80">{product.description}</p>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl text-accent-400">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="text-lg text-brand-100/50 line-through">{formatPrice(product.oldPrice)}</span>}
            <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">Save {off}%</span>
          </div>

          <div className="flex gap-3" aria-label="Time left on this deal">
            {(["days", "hours", "mins", "secs"] as const).map((unit) => (
              <div key={unit} className="w-18 rounded-2xl bg-white/10 py-3 text-center ring-1 ring-white/10">
                <motion.span
                  key={t?.[unit]}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="block font-display text-3xl tabular-nums"
                >
                  {t ? String(t[unit]).padStart(2, "0") : "--"}
                </motion.span>
                <span className="text-[10px] uppercase tracking-widest text-brand-100/60">{unit}</span>
              </div>
            ))}
          </div>

          <div className="max-w-md">
            <div className="mb-2 flex justify-between text-xs text-brand-100/70">
              <span>Sold: {sold}%</span>
              <span>Hurry, limited units</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-500 to-danger"
                initial={{ width: 0 }}
                whileInView={{ width: `${sold}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />
            </div>
          </div>

          <Link href={`/product/${product.slug}`} className="btn-accent group w-fit">
            Grab the deal <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="relative min-h-[360px] lg:min-h-full">
          <Image src={product.images[0]} alt={product.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.4 }}
            className="absolute right-6 top-6 grid size-24 place-items-center rounded-full bg-accent-500 text-center text-brand-950 shadow-xl"
          >
            <span className="font-display text-2xl font-bold leading-none">
              -{off}%
              <span className="block text-[10px] font-sans font-semibold uppercase tracking-widest">off</span>
            </span>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}
