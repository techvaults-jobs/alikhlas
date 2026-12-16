import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";
import { categories } from "@/lib/catalog";
import { milestones, mission, offerings, values, vision } from "@/lib/profile";
import { photo } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Marquee } from "@/components/home/marquee";
import { Stats } from "@/components/home/stats";

export const metadata: Metadata = {
  title: "About us",
  description: "Al-Ikhlas is a multi-category business offering fashion, kitchenware, household appliances and essential goods with sincerity and quality.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Al-Ikhlas"
        intro="A multi-category empire built on one word: sincerity."
        crumbs={[{ label: "About us" }]}
        image={photo("1441986300917-64674bd600d8")}
      />

      {/* Who we are */}
      <section className="container-x grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">Who we are</span>
          <h2 className="mt-3 font-display text-4xl leading-tight text-brand-950 md:text-5xl">Quality products for every need, under one roof.</h2>
          <div className="mt-6 space-y-4 text-lg text-muted">
            <p>
              Al-Ikhlas is a multi-category business dealing in a wide range of products — clothing and fashion,
              kitchen equipment, household appliances, home & living and many other essential goods.
            </p>
            <p>
              <em>Ikhlas</em> is an Arabic word meaning <strong className="text-ink">sincerity and purity of intention</strong>. It
              is the standard we hold ourselves to: honest products, honest prices and honest service. We are committed to
              providing quality products that meet the different needs of every customer — from a single household item to
              bulk supply for businesses.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Image src={photo("1556911261-6bd341186b2f")} alt="Customers in a kitchen" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </section>

      {/* Vision & mission */}
      <section className="bg-white py-20">
        <RevealGroup className="container-x grid gap-6 md:grid-cols-2">
          {[
            { Icon: Eye, title: "Our vision", text: vision },
            { Icon: Target, title: "Our mission", text: mission },
          ].map(({ Icon, title, text }) => (
            <RevealItem key={title} className="rounded-[2rem] bg-brand-900 p-10 text-white">
              <span className="grid size-14 place-items-center rounded-2xl bg-accent-500 text-brand-950">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-3xl">{title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-brand-100/85">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Values */}
      <section id="values" className="container-x scroll-mt-32 py-20 md:py-28">
        <SectionHeading align="center" eyebrow="What guides us" title="Our core values" />
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <RevealItem key={v.title} className="group rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:border-accent-400 hover:shadow-xl">
              <span className="font-display text-5xl text-accent-500/40 transition group-hover:text-accent-500">0{i + 1}</span>
              <h3 className="mt-4 font-display text-2xl text-brand-950">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <Marquee dark />

      {/* What we sell */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading eyebrow="What we offer" title="Our product departments" link={{ href: "/shop", label: "Shop all" }} />
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <RevealItem key={c.slug}>
              <Link href={`/category/${c.slug}`} className="group flex h-full items-start gap-5 rounded-3xl bg-white p-7 ring-1 ring-line transition hover:ring-brand-600">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-800 group-hover:text-accent-400">
                  <CategoryIcon name={c.icon} className="size-6" />
                </span>
                <span>
                  <span className="block font-display text-xl text-brand-950">{c.name}</span>
                  <span className="mt-1 block text-sm text-muted">{c.blurb}</span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {offerings.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="rounded-3xl bg-sand p-7">
              <h3 className="font-display text-xl text-brand-950">{o.title}</h3>
              <p className="mt-2 text-sm text-muted">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our journey" title="Growing with our customers" />
          <ol className="relative mx-auto max-w-3xl border-l-2 border-brand-100 pl-10">
            {milestones.map((m, i) => (
              <li key={m.year} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[3.05rem] top-1 size-6 rounded-full bg-accent-500 ring-4 ring-white" />
                <Reveal delay={i * 0.08}>
                  <p className="eyebrow">{m.year}</p>
                  <p className="mt-2 text-lg">{m.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Stats />

      <section className="container-x pt-20 text-center md:pt-28">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-brand-950 md:text-6xl">
            Ready to experience <em className="text-brand-700">Al-Ikhlas</em> quality?
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn-primary group">
              Start shopping <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-ghost text-brand-900">
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
