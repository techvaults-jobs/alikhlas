"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

export function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <div className="relative -mb-px flex flex-col items-start gap-6 border-b border-white/10 py-14 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="eyebrow text-accent-400">Stay in the loop</p>
        <h2 className="mt-3 font-display text-3xl text-white md:text-4xl">New arrivals & deals, first.</h2>
        <p className="mt-2 text-sm text-brand-100/70">One email a week. No spam — unsubscribe any time.</p>
      </div>
      <form
        className="flex w-full max-w-md gap-2 rounded-full bg-white/5 p-1.5 ring-1 ring-white/10 focus-within:ring-accent-500"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          // Honeypot: bots fill every field, humans never see this one.
          if (data.get("website")) return;
          // TODO: connect to the client's mailing provider (Mailchimp / Brevo).
          setDone(true);
          toast.success("You're subscribed — welcome to Al-Ikhlas!");
        }}
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-brand-100/50 outline-none"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button type="submit" className="btn-accent px-5" disabled={done}>
          {done ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
          <span className="hidden sm:inline">{done ? "Subscribed" : "Subscribe"}</span>
        </button>
      </form>
    </div>
  );
}
