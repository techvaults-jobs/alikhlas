import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch with Al-Ikhlas for orders, wholesale enquiries and customer support.",
};

const faqs = [
  { q: "How do I place an order?", a: "Add items to your cart and tap “Order on WhatsApp”. Our team confirms availability, delivery fee and payment before you pay." },
  { q: "Do you deliver outside Lagos?", a: "Yes — we deliver nationwide. Delivery fees and timelines depend on your location and order size." },
  { q: "Is delivery free?", a: `Delivery is free on orders above ${formatPrice(site.freeDeliveryThreshold)} within our standard delivery zones.` },
  { q: "What is your return policy?", a: "Unused items in original packaging can be returned within 7 days. Appliances are covered by the manufacturer's warranty." },
  { q: "Do you offer wholesale prices?", a: "Yes. Resellers, offices, hotels and event planners get special pricing on bulk orders. Send us a message to request a quote." },
];

export default function ContactPage() {
  const cards = [
    { Icon: Phone, title: "Call us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { Icon: Mail, title: "Email us", value: site.email, href: `mailto:${site.email}` },
    { Icon: MapPin, title: "Visit our store", value: site.address },
    { Icon: Clock, title: "Opening hours", value: site.hours },
  ];

  return (
    <>
      <PageHero title="Get in touch" intro="Questions, orders or wholesale enquiries — we're happy to help." crumbs={[{ label: "Contact" }]} />

      <section className="container-x -mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ Icon, title, value, href }, i) => (
          <Reveal key={title} delay={i * 0.06} className="relative rounded-3xl bg-white p-7 shadow-xl shadow-brand-950/5 ring-1 ring-line">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-800 text-accent-400">
              <Icon className="size-5" />
            </span>
            <p className="mt-5 text-sm text-muted">{title}</p>
            {href ? (
              <a href={href} className="mt-1 block font-semibold hover:text-brand-700">
                {value}
              </a>
            ) : (
              <p className="mt-1 font-semibold">{value}</p>
            )}
          </Reveal>
        ))}
      </section>

      <section id="wholesale" className="container-x grid scroll-mt-32 gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <span className="eyebrow">Send a message</span>
          <h2 className="mt-3 font-display text-4xl leading-tight text-brand-950 md:text-5xl">We&apos;d love to hear from you</h2>
          <p className="mt-4 text-lg text-muted">
            Fill in the form and we&apos;ll reply within one business day. For the fastest response, chat with us on WhatsApp.
          </p>
          <a href={whatsappLink(`Hello ${site.name}, I have an enquiry.`)} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-[#25D366] text-white hover:brightness-95">
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
          </a>
          <div className="mt-10 rounded-3xl bg-accent-100 p-7">
            <h3 className="font-display text-2xl text-brand-950">Wholesale & bulk orders</h3>
            <p className="mt-2 text-muted">
              Resellers, offices, hotels, schools and event planners enjoy volume pricing across all categories. Choose
              “Wholesale enquiry” in the form and tell us what you need.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>

      <section id="faq" className="scroll-mt-32 bg-white py-20 md:py-28">
        <div className="container-x max-w-3xl">
          <SectionHeading align="center" eyebrow="Good to know" title="Frequently asked questions" />
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-cream p-6 open:bg-white open:shadow-lg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-800 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
