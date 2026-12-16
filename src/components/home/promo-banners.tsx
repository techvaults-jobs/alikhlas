import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { photo } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const banners = [
  {
    eyebrow: "Kitchen upgrade",
    title: "Cookware built for every family meal",
    cta: "Shop kitchenware",
    href: "/category/kitchenware",
    image: photo("1556910103-1c02745aae4d"),
  },
  {
    eyebrow: "Home & living",
    title: "Make your space feel like home",
    cta: "Shop home & living",
    href: "/category/home-living",
    image: photo("1600494603989-9650cf6ddd3d"),
  },
];

export function PromoBanners() {
  return (
    <section className="container-x grid gap-4 md:grid-cols-2 md:gap-6">
      {banners.map((b, i) => (
        <Reveal key={b.href} delay={i * 0.1}>
          <Link href={b.href} className="group relative block aspect-[4/3] overflow-hidden rounded-[2rem] md:aspect-[5/4] lg:aspect-[16/11]">
            <Image
              src={b.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-tr from-brand-950/90 via-brand-950/40 to-transparent" />
            <span className="absolute inset-0 flex flex-col justify-end p-8 text-white md:p-10">
              <span className="eyebrow text-accent-400">{b.eyebrow}</span>
              <span className="mt-3 max-w-sm font-display text-3xl leading-tight md:text-4xl">{b.title}</span>
              <span className="mt-6 inline-flex w-fit items-center gap-2 border-b border-accent-400 pb-1 text-sm font-semibold">
                {b.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
