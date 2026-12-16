import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, productsIn } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

// Bento spans for the six categories (desktop). Larger tiles go to the headline categories.
const spans = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1",
];

export function CategoryBento() {
  return (
    <section className="container-x py-20 md:py-28">
      <SectionHeading
        eyebrow="Shop by category"
        title={
          <>
            One store, <em className="text-brand-700">endless</em> essentials
          </>
        }
        intro="From what you wear to what you cook with and the appliances that run your home — find it all under one roof."
        link={{ href: "/shop", label: "View all products" }}
      />
      <RevealGroup className="grid auto-rows-[220px] grid-cols-2 gap-3 md:gap-4 lg:auto-rows-[240px] lg:grid-cols-4">
        {categories.map((c, i) => (
          <RevealItem key={c.slug} className={cn("col-span-1", (i === 0 || i === 5) && "col-span-2", spans[i])}>
            <Link href={`/category/${c.slug}`} className="group relative block h-full overflow-hidden rounded-3xl bg-sand">
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/20 to-transparent transition-opacity group-hover:opacity-90" />
              <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
                <span>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-accent-400">
                    {productsIn(c.slug).length} products
                  </span>
                  <span className="mt-1 block font-display text-2xl leading-tight md:text-3xl">{c.name}</span>
                  <span className="mt-1 block max-h-0 overflow-hidden text-sm text-white/80 transition-all duration-500 group-hover:max-h-12">
                    {c.blurb}
                  </span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition duration-500 group-hover:rotate-45 group-hover:bg-accent-500 group-hover:text-brand-950">
                  <ArrowUpRight className="size-5" />
                </span>
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
