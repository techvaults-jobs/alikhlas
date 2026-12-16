"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-x flex flex-col items-center py-32 text-center">
      <p className="font-display text-6xl text-accent-500">Oops</p>
      <h1 className="mt-4 font-display text-4xl text-brand-950">Something went wrong</h1>
      <p className="mt-3 max-w-md text-muted">Please try again. If it keeps happening, reach us on WhatsApp and we&apos;ll help you complete your order.</p>
      <div className="mt-8 flex gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          <RotateCcw className="size-4" /> Try again
        </button>
        <Link href="/" className="btn-ghost text-brand-900">
          Go home
        </Link>
      </div>
    </section>
  );
}
