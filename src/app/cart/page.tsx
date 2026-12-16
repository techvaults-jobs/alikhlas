import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { CartView } from "@/components/shop/cart-view";

export const metadata: Metadata = { title: "Your cart" };

export default function CartPage() {
  return (
    <>
      <PageHero title="Your cart" crumbs={[{ label: "Cart" }]} />
      <section className="container-x py-14">
        <CartView />
      </section>
    </>
  );
}
