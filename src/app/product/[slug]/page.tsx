import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { getCategory, getProduct, products, relatedProducts } from "@/lib/catalog";
import { site } from "@/lib/site";
import { discountPercent, formatPrice } from "@/lib/utils";
import { Stars } from "@/components/ui/stars";
import { Reveal } from "@/components/ui/reveal";
import { AddToCart } from "@/components/shop/add-to-cart";
import { ProductCard } from "@/components/shop/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StickyBuyBar } from "@/components/shop/sticky-buy-bar";
import { RecentlyViewed, TrackView } from "@/components/shop/recently-viewed";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.short,
    openGraph: { images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const off = discountPercent(product.price, product.oldPrice);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.price,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <TrackView slug={product.slug} />
      <StickyBuyBar product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x py-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <Link href="/" className="hover:text-brand-700">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link href={`/category/${category.slug}`} className="hover:text-brand-700">
            {category.name}
          </Link>
          <ChevronRight className="size-3.5" />
          <span aria-current="page" className="text-ink">
            {product.name}
          </span>
        </nav>
      </div>

      <section className="container-x grid gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative aspect-square overflow-hidden rounded-[2rem] bg-sand lg:sticky lg:top-32 lg:self-start">
          <Image src={product.images[0]} alt={product.name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-110" />
          {off > 0 && (
            <span className="absolute left-5 top-5 rounded-full bg-danger px-4 py-1.5 text-sm font-bold text-white">-{off}%</span>
          )}
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-6">
          <div>
            <Link href={`/category/${category.slug}`} className="eyebrow">
              {category.name}
            </Link>
            <h1 className="mt-3 font-display text-4xl leading-tight text-brand-950 md:text-5xl">{product.name}</h1>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted">
              <Stars rating={product.rating} /> {product.rating} · {product.reviews} reviews
              <span className={product.inStock ? "ml-3 font-semibold text-brand-600" : "ml-3 font-semibold text-danger"}>
                ● {product.inStock ? "In stock" : "Out of stock"}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl text-brand-900">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="text-xl text-muted line-through">{formatPrice(product.oldPrice)}</span>}
          </div>

          <p className="text-lg leading-relaxed text-muted">{product.description}</p>

          <ul className="grid grid-cols-2 gap-3">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm ring-1 ring-line">
                <BadgeCheck className="size-4 shrink-0 text-brand-600" /> {h}
              </li>
            ))}
          </ul>

          <div id="buy-box">
            <AddToCart product={product} />
          </div>

          <div className="grid gap-4 rounded-2xl bg-brand-50 p-5 text-sm sm:grid-cols-3">
            <p className="flex items-center gap-2">
              <Truck className="size-5 text-brand-700" /> Delivery nationwide
            </p>
            <p className="flex items-center gap-2">
              <RotateCcw className="size-5 text-brand-700" /> 7-day returns
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-brand-700" /> Quality checked
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="You may also like" title="Complete your order" link={{ href: `/category/${category.slug}`, label: `More in ${category.name}` }} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {relatedProducts(product).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <RecentlyViewed exclude={product.slug} />
    </>
  );
}
