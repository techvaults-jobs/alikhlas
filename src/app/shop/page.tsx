import type { Metadata } from "next";
import { Suspense } from "react";
import { photo } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { ProductBrowser } from "@/components/shop/product-browser";
import { GridSkeleton } from "@/components/shop/grid-skeleton";

export const metadata: Metadata = {
  title: "Shop all products",
  description: "Browse fashion, kitchenware, household appliances, home & living and everyday essentials at Al-Ikhlas.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        title="Shop everything"
        intro="Fashion, kitchenware, appliances and home essentials — quality picked for every need."
        crumbs={[{ label: "Shop" }]}
        image={photo("1483985988355-763728e1935b")}
      />
      <section className="container-x py-14">
        <Suspense fallback={<GridSkeleton />}>
          <ProductBrowser />
        </Suspense>
      </section>
    </>
  );
}
