"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

// TODO: replace with the client's real figures before launch.
const stats = [
  { value: 5000, suffix: "+", label: "Products in stock" },
  { value: 12000, suffix: "+", label: "Happy customers" },
  { value: 6, suffix: "", label: "Product departments" },
  { value: 98, suffix: "%", label: "Satisfaction rate" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => (node.textContent = Math.round(v).toLocaleString("en-NG") + suffix),
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand-800 py-16 text-white">
      <div className="pointer-events-none absolute -right-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-accent-500/15 blur-3xl" />
      <RevealGroup className="container-x relative grid grid-cols-2 gap-10 lg:grid-cols-4">
        {stats.map((s) => (
          <RevealItem key={s.label} className="text-center lg:border-l lg:border-white/10 lg:first:border-0">
            <p className="font-display text-5xl text-accent-400 md:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm uppercase tracking-widest text-brand-100/75">{s.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
