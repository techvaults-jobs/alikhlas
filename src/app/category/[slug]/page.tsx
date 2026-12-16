import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories, getCategory } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { ProductBrowser } from "@/components/shop/product-browser";
import { GridSkeleton } from "@/components/shop/grid-skeleton";
import { CategoryIcon } from "@/components/ui/category-icon";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? { title: category.name, description: category.blurb } : {};
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <PageHero title={category.name} intro={category.blurb} crumbs={[{ label: "Shop", href: "/shop" }, { label: category.name }]} image={category.image} />
      <nav aria-label="Categories" className="border-b border-line bg-white">
        <div className="container-x flex gap-2 overflow-x-auto py-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              aria-current={c.slug === slug ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
                c.slug === slug ? "bg-brand-800 text-white" : "bg-sand hover:bg-brand-100",
              )}
            >
              <CategoryIcon name={c.icon} className="size-4" />
              {c.name}
            </Link>
          ))}
        </div>
      </nav>
      <section className="container-x py-14">
        <Suspense fallback={<GridSkeleton />}>
          <ProductBrowser key={slug} lockedCategory={category.slug} />
        </Suspense>
      </section>
    </>
  );
}
