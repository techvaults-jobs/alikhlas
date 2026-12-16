import { cn } from "@/lib/utils";

const words = ["Fashion", "Kitchenware", "Home Appliances", "Home & Living", "Beauty & Care", "Everyday Essentials"];

/** Infinite scrolling ribbon. Content is duplicated so the -50% loop is seamless. */
export function Marquee({ dark = false, className }: { dark?: boolean; className?: string }) {
  const row = [...words, ...words];
  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y py-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]",
        dark ? "border-brand-800 bg-brand-950 text-white" : "border-line bg-cream text-brand-950",
        className,
      )}
      aria-hidden
    >
      <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {row.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span
              className={cn(
                "font-display text-4xl italic md:text-6xl",
                i % 2 === 1 && "text-transparent [-webkit-text-stroke:1px_currentColor]",
              )}
            >
              {w}
            </span>
            <span className="text-2xl text-accent-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
