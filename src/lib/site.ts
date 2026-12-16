// Business details. Items marked TODO are placeholders awaiting client confirmation.
export const site = {
  name: "Al-Ikhlas",
  legalName: "Al-Ikhlas Empire", // TODO: confirm registered name / RC number
  tagline: "Quality for every home",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alikhlas.ng", // TODO: final domain
  description:
    "Al-Ikhlas is a multi-category store for fashion, kitchenware, household appliances and everyday essentials — quality products for every need, delivered with sincerity.",
  phone: "+234 800 000 0000", // TODO
  whatsapp: "2348000000000", // TODO: international format, digits only
  email: "hello@alikhlas.ng", // TODO
  address: "Lagos, Nigeria", // TODO: full store address
  hours: "Mon – Sat, 8:00am – 7:00pm",
  freeDeliveryThreshold: 150000,
  socials: {
    instagram: "#",
    facebook: "#",
    x: "#",
    tiktok: "#",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Deals", href: "/shop?sort=deals" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
