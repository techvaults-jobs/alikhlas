"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stars } from "@/components/ui/stars";

// SAMPLE copy for layout only — replace with genuine customer reviews before launch.
const reviews = [
  { name: "Customer name", place: "Lagos", text: "The casserole pot is excellent quality and delivery was quick. I've already recommended Al-Ikhlas to my sisters." },
  { name: "Customer name", place: "Abuja", text: "Ordered a washing machine on WhatsApp — they confirmed everything first, then delivered and installed. Very professional." },
  { name: "Customer name", place: "Ibadan", text: "Lovely dresses and fair prices. It's nice to get clothes and kitchen things from one trusted store." },
  { name: "Customer name", place: "Kano", text: "I buy rice and household items in bulk for my shop. Their wholesale prices and service are reliable." },
  { name: "Customer name", place: "Port Harcourt", text: "My sofa arrived exactly as pictured. The team kept me updated all the way." },
];

export function Testimonials() {
  const [ref, embla] = useEmblaCarousel({ align: "start", loop: true }, [Autoplay({ delay: 5000, stopOnMouseEnter: true })]);

  return (
    <section className="overflow-hidden bg-sand py-20 md:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="Customer love" title="What our customers say" className="mb-0 md:mb-0" />
          <div className="mb-2 hidden gap-2 md:flex">
            <button type="button" aria-label="Previous review" onClick={() => embla?.scrollPrev()} className="grid size-12 place-items-center rounded-full border border-brand-900/20 hover:bg-brand-900 hover:text-white">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next review" onClick={() => embla?.scrollNext()} className="grid size-12 place-items-center rounded-full border border-brand-900/20 hover:bg-brand-900 hover:text-white">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
        <div ref={ref} className="mt-12 overflow-visible">
          <div className="-ml-5 flex">
            {reviews.map((r, i) => (
              <figure key={i} className="min-w-0 flex-[0_0_88%] pl-5 sm:flex-[0_0_60%] lg:flex-[0_0_36%]">
                <div className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <Quote className="size-9 text-accent-500" />
                  <Stars rating={5} className="mt-5" />
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">“{r.text}”</blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                    <span className="grid size-11 place-items-center rounded-full bg-brand-800 font-display text-lg text-accent-400">
                      {r.place[0]}
                    </span>
                    <span>
                      <span className="block font-semibold">{r.name}</span>
                      <span className="block text-sm text-muted">{r.place}</span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
