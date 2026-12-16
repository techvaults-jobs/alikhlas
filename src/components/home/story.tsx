"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { photo } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const points = [
  "Carefully sourced, quality-checked products",
  "Fair, transparent pricing — retail and wholesale",
  "Friendly support before and after you buy",
];

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yFront = useTransform(scrollYProgress, [0, 1], [-30, 50]);

  return (
    <section className="container-x grid items-center gap-16 py-20 md:py-28 lg:grid-cols-2">
      <div ref={ref} className="relative h-[460px] md:h-[560px]">
        <motion.div style={{ y: yBack }} className="absolute left-0 top-0 h-[80%] w-[72%] overflow-hidden rounded-[2rem]">
          <Image src={photo("1556911261-6bd341186b2f")} alt="Customers enjoying their kitchen" fill sizes="(min-width: 1024px) 36vw, 72vw" className="object-cover" />
        </motion.div>
        <motion.div
          style={{ y: yFront }}
          className="absolute bottom-0 right-0 h-[55%] w-[52%] overflow-hidden rounded-[2rem] border-8 border-cream shadow-2xl"
        >
          <Image src={photo("1490481651871-ab68de25d43d")} alt="Clothing on display" fill sizes="(min-width: 1024px) 26vw, 52vw" className="object-cover" />
        </motion.div>
        <div className="absolute left-[58%] top-8 grid size-28 place-items-center rounded-full bg-accent-500 text-center text-brand-950 shadow-xl">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_18s_linear_infinite]" aria-hidden>
            <defs>
              <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <text className="fill-brand-950 text-[10.5px] font-semibold uppercase tracking-[0.2em]">
              <textPath href="#circle">Sincerity · Quality · Value ·</textPath>
            </text>
          </svg>
          <span className="font-display text-2xl">✦</span>
        </div>
      </div>

      <Reveal>
        <span className="eyebrow">Our story</span>
        <h2 className="mt-3 font-display text-4xl leading-tight text-brand-950 md:text-5xl">
          <em>Ikhlas</em> means sincerity — and that&apos;s how we do business.
        </h2>
        <p className="mt-6 text-lg text-muted">
          Al-Ikhlas began with a simple promise: give every customer honest value. Today we bring together fashion,
          kitchenware, household appliances and everyday essentials so families, homes and businesses can find
          quality products they trust — all in one place.
        </p>
        <ul className="mt-8 space-y-4">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800">
                <Check className="size-3.5" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link href="/about" className="btn-primary group mt-10">
          Discover our story <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
