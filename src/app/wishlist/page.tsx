import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { WishlistView } from "@/components/shop/wishlist-view";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <>
      <PageHero title="Your wishlist" intro="Items you've saved for later." crumbs={[{ label: "Wishlist" }]} />
      <section className="container-x py-14">
        <WishlistView />
      </section>
    </>
  );
}
