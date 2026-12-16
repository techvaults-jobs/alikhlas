import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/about", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const cats = categories.map((c) => ({
    url: `${site.url}/category/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  const items = products.map((p) => ({
    url: `${site.url}/product/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
    images: [p.images[0]],
  }));
  return [...pages, ...cats, ...items];
}
