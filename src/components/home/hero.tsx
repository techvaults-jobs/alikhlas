"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { photo, cn } from "@/lib/utils";

const slides = [
  {
    eyebrow: "New season fashion",
    title: ["Dress well,", "live well."],
    text: "Fresh styles for men, women and the whole family — from everyday basics to Owambe-ready statement pieces.",
    cta: { label: "Shop fashion", href: "/category/fashion" },
    image: photo("1441986300917-64674bd600d8"),
  },
  {
    eyebrow: "Kitchen essentials",
    title: ["Cook with", "confidence."],
    text: "Durable pots, pans, knives and tableware chosen for real Nigerian kitchens and the meals that matter.",
    cta: { label: "Shop kitchenware", href: "/category/kitchenware" },
    image: photo("1556909172-54557c7e4fb7"),
  },
  {
    eyebrow: "Appliances & home",
    title: ["Everything your", "home needs."],
    text: "Fridges, washers, TVs and furniture with warranty, delivery and honest prices — all in one place.",
    cta: { label: "Shop appliances", href: "/category/home-appliances" },
    image: photo("1588854337236-6889d631faa8"),
  },
];

const DELAY = 6500;

export function Hero() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 30 }, [
    Autoplay({ delay: DELAY, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => embla && setIndex(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  const slide = slides[index];

  return (
    <section className="relative isolate h-[min(88vh,820px)] min-h-[560px] overflow-hidden bg-brand-950" aria-roledescription="carousel">
      <div ref={emblaRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full">
          {slides.map((s, i) => (
            <div key={s.title.join()} className="relative h-full min-w-0 flex-[0_0_100%] overflow-hidden" aria-hidden={i !== index}>
              <Image
                src={s.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={cn("object-cover", i === index && "animate-kenburns")}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/70 to-brand-950/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-950/80 to-transparent" />

      <div className="container-x pointer-events-none relative flex h-full items-center">
        <div className="pointer-events-auto max-w-2xl text-white">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial="hidden" animate="show" exit="exit">
              <motion.p
                variants={fade(0)}
                className="eyebrow text-accent-400"
              >
                {slide.eyebrow}
              </motion.p>
              <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl">
                {slide.title.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span variants={rise(0.1 + i * 0.12)} className={cn("block", i === 1 && "italic text-accent-400")}>
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p variants={fade(0.4)} className="mt-6 max-w-lg text-base text-brand-100/85 sm:text-lg">
                {slide.text}
              </motion.p>
              <motion.div variants={fade(0.5)} className="mt-9 flex flex-wrap gap-3">
                <Link href={slide.cta.href} className="btn-accent group">
                  {slide.cta.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/shop" className="btn-ghost text-white">
                  Browse all products
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating trust card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="pointer-events-auto absolute bottom-28 right-8 hidden animate-float rounded-2xl bg-white/10 p-5 text-white ring-1 ring-white/20 backdrop-blur-xl xl:block"
        >
          <div className="flex -space-x-2">
            {["bg-accent-400", "bg-brand-600", "bg-accent-600", "bg-brand-100"].map((c) => (
              <span key={c} className={cn("size-8 rounded-full ring-2 ring-brand-950", c)} />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1 text-accent-400">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </div>
          <p className="mt-1 text-sm font-semibold">Trusted by happy homes</p>
          <p className="text-xs text-brand-100/70">Quality you can rely on</p>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="container-x absolute inset-x-0 bottom-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s.eyebrow}
              type="button"
              onClick={() => embla?.scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className="group relative h-1 w-14 overflow-hidden rounded-full bg-white/25"
            >
              {i === index && (
                <motion.span
                  key={`p-${index}`}
                  className="absolute inset-y-0 left-0 bg-accent-400"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: DELAY / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
          <span className="ml-2 font-display text-sm text-white/70">
            0{index + 1} / 0{slides.length}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => embla?.scrollPrev()}
            className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-brand-950"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => embla?.scrollNext()}
            className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-brand-950"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

function fade(delay: number) {
  return {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
  };
}

function rise(delay: number) {
  return {
    hidden: { y: "110%" },
    show: { y: 0, transition: { delay, duration: 0.9, ease } },
    exit: { y: "-110%", transition: { duration: 0.35 } },
  };
}
