# Al-Ikhlas — Website

Multi-category e-commerce storefront for **Al-Ikhlas** (fashion, kitchenware, household appliances, home & living and everyday essentials). Built by TechVaults.

## Stack

- **Next.js 16** (App Router, Cache Components, Turbopack) + **TypeScript**
- **Tailwind CSS v4** — brand tokens in `src/app/globals.css`
- **Motion** (`motion/react`) — scroll reveals, parallax, page micro-interactions
- **Embla Carousel** — hero slider & testimonials
- **Zustand** — cart & wishlist (persisted to `localStorage`)
- **Sonner** — toasts · **Lucide** — icons

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages prerender statically)
npm run lint
```

## Project structure

```
src/
  app/                 routes: / shop category/[slug] product/[slug] cart wishlist about contact
  components/
    home/              home-page sections (hero, bento, tabs, deal, stats, story, testimonials…)
    layout/            header (mega menu, search, mobile nav), footer, newsletter, floating chrome
    shop/              product card, browser/filters, cart drawer, quick view, add-to-cart
    ui/                shared primitives (Reveal, SectionHeading, PageHero, Logo, icons)
  lib/
    catalog.ts         categories & products  ← edit stock here
    site.ts            business details (phone, WhatsApp, address)  ← edit contacts here
    profile.ts         About-page copy (vision, mission, values)
    store.ts           cart / wishlist state + WhatsApp order message
docs/
  COMPANY_PROFILE.md   client company profile (draft)
```

## How ordering works (phase 1)

No payment gateway yet. Customers add items to the cart and tap **Order on WhatsApp**: the cart (items, quantities, subtotal and optional delivery details) is sent as a pre-filled WhatsApp message to the business number in `src/lib/site.ts`. The team confirms availability, delivery and payment directly — a common, trusted flow for Nigerian retail. Paystack/Flutterwave checkout can be added in phase 2.

## Before launch — waiting on client

| Item | Where to change |
|---|---|
| Logo | `src/components/ui/logo.tsx` (provisional SVG wordmark) |
| Brand colours | CSS variables at the top of `src/app/globals.css` — the whole site re-themes from there |
| Phone, WhatsApp, email, address, socials | `src/lib/site.ts` (all marked `TODO`) |
| Real products, prices & photos | `src/lib/catalog.ts` (currently placeholders with Unsplash photos) |
| Stats figures | `src/components/home/stats.tsx` |
| Testimonials | `src/components/home/testimonials.tsx` (sample copy — must be replaced) |
| Company history | `src/lib/profile.ts` → `milestones` |
| Newsletter provider | `src/components/layout/newsletter.tsx` |
| Domain | `metadataBase` in `src/app/layout.tsx` |

## Design approach

Patterns drawn from top-selling multi-category WooCommerce themes (WoodMart, XStore, Porto, Flatsome): mega menu, hero slider, category grid, product tabs, deal-of-the-week countdown, quick view, sticky cart, promo banners and wholesale CTA. These are combined with the TechVaults house style seen on past builds such as Escapade: contact utility bar, full-width slider hero, card grids with "learn more" links, a newsletter with a honeypot field, a rich footer and the TechVaults credit.

Motion is used to guide the eye, not decorate. Content fades in on scroll, the story images use parallax, and counters animate. The header hides as you scroll down and returns when you scroll up. Product cards zoom on hover. All of it honours `prefers-reduced-motion`.
