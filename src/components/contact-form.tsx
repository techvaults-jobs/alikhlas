"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const topics = ["General enquiry", "Order support", "Wholesale enquiry", "Returns & warranty", "Partnership"];

/**
 * No backend yet: on submit the message opens in WhatsApp, pre-filled.
 * TODO: swap for an email API route (e.g. Resend) once the client's mailbox is set up.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-4 rounded-[2rem] bg-white p-8 ring-1 ring-line md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        if (d.get("company_site")) return; // honeypot
        const text = [
          `Hello ${site.name}, ${d.get("topic")}:`,
          "",
          String(d.get("message")),
          "",
          `— ${d.get("name")} (${d.get("phone")}${d.get("email") ? `, ${d.get("email")}` : ""})`,
        ].join("\n");
        window.open(whatsappLink(text), "_blank", "noopener");
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Phone number" name="phone" type="tel" required />
      </div>
      <Field label="Email (optional)" name="email" type="email" />
      <div>
        <label htmlFor="topic" className="mb-1.5 block text-sm font-medium">
          Topic
        </label>
        <select id="topic" name="topic" className="input">
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className="input resize-none" placeholder="How can we help?" />
      </div>
      <input type="text" name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button type="submit" className="btn-primary w-full">
        <Send className="size-4" /> {sent ? "Opened in WhatsApp — send again?" : "Send message"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input id={name} name={name} type={type} required={required} className="input" />
    </div>
  );
}
