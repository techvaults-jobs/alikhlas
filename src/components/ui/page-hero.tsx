import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./reveal";

type Crumb = { label: string; href?: string };

export function PageHero({ title, intro, crumbs, image }: { title: string; intro?: string; crumbs: Crumb[]; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 py-20 text-white md:py-28">
      {image && <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-30" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/80 to-brand-950/40" />
      <Reveal className="container-x">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-brand-100/70">
          <Link href="/" className="hover:text-accent-400">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" />
              {c.href ? (
                <Link href={c.href} className="hover:text-accent-400">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-white">
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="font-display text-5xl leading-tight md:text-7xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-brand-100/80">{intro}</p>}
      </Reveal>
    </section>
  );
}
