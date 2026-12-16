import Link from "next/link";
import { cn } from "@/lib/utils";

/** Provisional wordmark — replace with the client's logo file when supplied. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" aria-label="Al-Ikhlas home" className={cn("group inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 40 40" className="size-9 shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden>
        <rect x="6" y="6" width="28" height="28" rx="4" className="fill-accent-500" transform="rotate(45 20 20)" />
        <rect x="11" y="11" width="18" height="18" rx="2" className={light ? "fill-brand-950" : "fill-brand-800"} />
        <path d="M20 13.5 L22 19 L20 26.5 L18 19 Z" className="fill-accent-400" />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-display text-2xl font-semibold tracking-tight", light ? "text-white" : "text-brand-950")}>
          Al-Ikhlas
        </span>
        <span className={cn("block text-[10px] font-semibold uppercase tracking-[0.3em]", light ? "text-accent-400" : "text-accent-600")}>
          Empire Stores
        </span>
      </span>
    </Link>
  );
}
