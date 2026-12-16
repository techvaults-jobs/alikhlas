import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function WholesaleCta() {
  return (
    <section className="container-x pt-20 md:pt-28">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-accent-100 px-8 py-14 md:px-16">
        <div className="pointer-events-none absolute -right-10 -top-10 size-64 rotate-45 rounded-3xl border-[24px] border-accent-400/30" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
              <Store className="size-5" /> For resellers, offices & events
            </span>
            <h2 className="mt-3 font-display text-3xl leading-tight text-brand-950 md:text-5xl">Buying in bulk? Get wholesale prices.</h2>
            <p className="mt-3 text-muted">Stock your shop, office, hotel or event with special pricing on volume orders across every category.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink("Hello, I'd like wholesale pricing for a bulk order.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Request a quote
            </a>
            <Link href="/contact#wholesale" className="btn-ghost group text-brand-900">
              Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
