import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { FacebookIcon, InstagramIcon, TikTokIcon, XIcon } from "@/components/ui/social-icons";
import { Newsletter } from "./newsletter";
import { CurrentYear } from "./current-year";

const socials = [
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.socials.x, label: "X", Icon: XIcon },
  { href: site.socials.tiktok, label: "TikTok", Icon: TikTokIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-brand-100">
      <Pattern />
      <div className="container-x relative">
        <Newsletter />

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="space-y-5">
            <Logo light />
            <p className="max-w-xs text-sm leading-relaxed text-brand-100/70">{site.description}</p>
            <div className="flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/10 transition hover:-translate-y-1 hover:border-accent-500 hover:text-accent-400"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Shop">
            {categories.map((c) => (
              <FooterLink key={c.slug} href={`/category/${c.slug}`}>
                {c.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Company">
            <FooterLink href="/about">About Us</FooterLink>
            <FooterLink href="/about#values">Our Values</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/contact#wholesale">Wholesale Enquiries</FooterLink>
            <FooterLink href="/contact#faq">Delivery & Returns</FooterLink>
          </FooterCol>

          <FooterCol title="Visit or reach us">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" /> {site.address}
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex gap-3 hover:text-accent-400">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-400" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-accent-400">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-400" /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent-400" /> {site.hours}
            </li>
          </FooterCol>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-brand-100/60 md:flex-row">
          <p>
            © <CurrentYear /> {site.legalName}. All rights reserved.
          </p>
          <p>
            Designed & developed by{" "}
            <a href="https://techvaults.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-400 hover:underline">
              TechVaults
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 font-display text-lg text-white">{title}</h3>
      <ul className="space-y-3 text-sm text-brand-100/75">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-block transition hover:translate-x-1 hover:text-accent-400">
        {children}
      </Link>
    </li>
  );
}

/** Subtle geometric lattice — a nod to the provisional logo mark. */
function Pattern() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]" aria-hidden>
      <defs>
        <pattern id="lattice" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="24" height="24" fill="none" stroke="white" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lattice)" />
    </svg>
  );
}
