import { Hero } from "@/components/home/hero";
import { ValueProps } from "@/components/home/value-props";
import { CategoryBento } from "@/components/home/category-bento";
import { ProductTabs } from "@/components/home/product-tabs";
import { Marquee } from "@/components/home/marquee";
import { DealOfWeek } from "@/components/home/deal-of-week";
import { PromoBanners } from "@/components/home/promo-banners";
import { Stats } from "@/components/home/stats";
import { Story } from "@/components/home/story";
import { Testimonials } from "@/components/home/testimonials";
import { WholesaleCta } from "@/components/home/wholesale-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <CategoryBento />
      <ProductTabs />
      <Marquee />
      <DealOfWeek />
      <PromoBanners />
      <Story />
      <Stats />
      <Testimonials />
      <WholesaleCta />
    </>
  );
}
