import { photo } from "./utils";

/*
 * Catalogue. The site is driven entirely from this file, so it can later be
 * swapped for a CMS / inventory API without touching components.
 * Products, prices and photos below are PLACEHOLDERS until the client shares
 * their actual stock list ("available goods").
 */

export type CategorySlug =
  | "fashion"
  | "kitchenware"
  | "home-appliances"
  | "home-living"
  | "beauty-care"
  | "essentials";

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: string;
  icon: "shirt" | "chef-hat" | "washing-machine" | "sofa" | "sparkles" | "shopping-basket";
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  oldPrice?: number;
  images: string[];
  rating: number;
  reviews: number;
  badge?: "New" | "Hot" | "Bestseller" | "Limited";
  featured?: boolean;
  inStock: boolean;
  short: string;
  description: string;
  highlights: string[];
};

export const categories: Category[] = [
  {
    slug: "fashion",
    name: "Fashion",
    blurb: "Clothing, footwear & bags for every occasion",
    image: photo("1520006403909-838d6b92c22e"),
    icon: "shirt",
  },
  {
    slug: "kitchenware",
    name: "Kitchenware",
    blurb: "Cookware, cutlery & tableware that lasts",
    image: photo("1590794056226-79ef3a8147e1"),
    icon: "chef-hat",
  },
  {
    slug: "home-appliances",
    name: "Home Appliances",
    blurb: "Fridges, washers, TVs & small appliances",
    image: photo("1626806787461-102c1bfaaea1"),
    icon: "washing-machine",
  },
  {
    slug: "home-living",
    name: "Home & Living",
    blurb: "Furniture, bedding, lighting & décor",
    image: photo("1618220179428-22790b461013"),
    icon: "sofa",
  },
  {
    slug: "beauty-care",
    name: "Beauty & Care",
    blurb: "Skincare and personal care essentials",
    image: photo("1608571423902-eed4a5ad8108"),
    icon: "sparkles",
  },
  {
    slug: "essentials",
    name: "Everyday Essentials",
    blurb: "Foodstuff and household staples in bulk",
    image: photo("1586201375761-83865001e31c"),
    icon: "shopping-basket",
  },
];

export const products: Product[] = [
  // Fashion
  {
    slug: "classic-bomber-jacket",
    name: "Classic Bomber Jacket",
    category: "fashion",
    price: 28500,
    oldPrice: 35000,
    images: [photo("1591047139829-d91aecb6caea")],
    rating: 4.7,
    reviews: 38,
    badge: "Hot",
    featured: true,
    inStock: true,
    short: "Lightweight, water-resistant bomber in rust brown.",
    description:
      "A timeless bomber cut from a lightweight, water-resistant shell with a soft lining. Ribbed collar, cuffs and hem keep the shape sharp, while the sleeve pocket adds a utility touch.",
    highlights: ["Water-resistant shell", "Sizes S – XXL", "Sleeve utility pocket", "Machine washable"],
  },
  {
    slug: "floral-wrap-midi-dress",
    name: "Floral Wrap Midi Dress",
    category: "fashion",
    price: 24000,
    images: [photo("1572804013309-59a88b7e92f1")],
    rating: 4.9,
    reviews: 64,
    badge: "Bestseller",
    featured: true,
    inStock: true,
    short: "Flowing red floral midi with a belted waist.",
    description:
      "Made for celebrations and Sunday best alike — a flowing midi dress in a vivid floral print with flutter sleeves and a flattering belted waist.",
    highlights: ["Breathable fabric", "Belt included", "Sizes 8 – 18", "Fully lined skirt"],
  },
  {
    slug: "essential-cotton-sweatshirt",
    name: "Essential Cotton Sweatshirt",
    category: "fashion",
    price: 15500,
    images: [photo("1620799140408-edc6dcb6d633")],
    rating: 4.5,
    reviews: 21,
    badge: "New",
    inStock: true,
    short: "Soft brushed-cotton crew neck in clean white.",
    description:
      "The everyday layer. Brushed cotton fleece, a relaxed fit and ribbed trims make this crew neck easy to wear with anything.",
    highlights: ["100% brushed cotton", "Relaxed fit", "Unisex sizing", "Pre-shrunk"],
  },
  {
    slug: "graphic-cotton-tee",
    name: "Graphic Cotton Tee",
    category: "fashion",
    price: 8500,
    oldPrice: 10000,
    images: [photo("1576566588028-4147f3842f27")],
    rating: 4.4,
    reviews: 17,
    inStock: true,
    short: "Heavyweight sand tee with bold front print.",
    description: "A heavyweight cotton tee with a bold, crack-resistant front print. Boxy cut, dropped shoulders.",
    highlights: ["220gsm cotton", "Boxy fit", "Screen printed", "Sizes S – XXL"],
  },
  {
    slug: "smart-casual-bundle",
    name: "Men's Smart-Casual Bundle",
    category: "fashion",
    price: 32000,
    oldPrice: 41000,
    images: [photo("1544441893-675973e31985")],
    rating: 4.8,
    reviews: 29,
    badge: "Limited",
    featured: true,
    inStock: true,
    short: "Chinos, tee, sneakers and watch — one easy bundle.",
    description:
      "Everything you need for a sharp weekend look: tailored chinos, a premium black tee, white leather-look sneakers and a minimalist watch.",
    highlights: ["4-piece bundle", "Save over 20%", "Mix-and-match sizes", "Gift-ready packaging"],
  },
  {
    slug: "floral-stiletto-pumps",
    name: "Floral Stiletto Pumps",
    category: "fashion",
    price: 19900,
    images: [photo("1543163521-1bf539c55dd2")],
    rating: 4.6,
    reviews: 12,
    inStock: true,
    short: "Statement pointed-toe pumps in a blue floral print.",
    description: "Pointed-toe stiletto pumps with a cushioned insole, finished in a striking blue floral print.",
    highlights: ["10cm heel", "Cushioned insole", "Sizes 37 – 42", "Non-slip sole"],
  },
  {
    slug: "structured-leather-handbag",
    name: "Structured Top-Handle Bag",
    category: "fashion",
    price: 34000,
    images: [photo("1584917865442-de89df76afd3")],
    rating: 4.7,
    reviews: 9,
    badge: "New",
    inStock: true,
    short: "Polished top-handle bag with detachable strap.",
    description:
      "A polished, structured top-handle bag with a secure clasp, a roomy interior and a detachable shoulder strap.",
    highlights: ["Detachable strap", "Interior zip pocket", "Gold-tone hardware", "Dust bag included"],
  },

  // Kitchenware
  {
    slug: "enamel-cast-iron-casserole",
    name: "Enamel Cast-Iron Casserole Pot",
    category: "kitchenware",
    price: 45000,
    oldPrice: 52000,
    images: [photo("1590794056226-79ef3a8147e1")],
    rating: 4.9,
    reviews: 83,
    badge: "Bestseller",
    featured: true,
    inStock: true,
    short: "5.2L enamelled cast-iron pot for stews and soups.",
    description:
      "Slow-cook stews, soups and jollof to perfection. Heavy cast iron spreads heat evenly, and the chip-resistant enamel cleans up easily.",
    highlights: ["5.2 litre capacity", "Works on gas, electric & induction", "Oven safe to 250°C", "Chip-resistant enamel"],
  },
  {
    slug: "chefs-knife-set",
    name: "Chef's Knife Set with Roll",
    category: "kitchenware",
    price: 38000,
    images: [photo("1593618998160-e34014e67546")],
    rating: 4.8,
    reviews: 26,
    featured: true,
    inStock: true,
    short: "Five-piece forged steel set in a leather roll.",
    description:
      "Three forged steel knives, a carving fork and a honing rod with warm wooden handles — stored safely in a leather knife roll.",
    highlights: ["High-carbon stainless steel", "Ergonomic wood handles", "Leather storage roll", "Great gift"],
  },
  {
    slug: "stoneware-cup-set",
    name: "Stoneware Cup Set (6 pcs)",
    category: "kitchenware",
    price: 12500,
    images: [photo("1610701596007-11502861dcfa")],
    rating: 4.6,
    reviews: 19,
    badge: "New",
    inStock: true,
    short: "Hand-glazed speckled stoneware cups.",
    description: "Six hand-glazed stoneware cups with a speckled finish — for tea, coffee or serving small bites.",
    highlights: ["Set of 6", "Microwave & dishwasher safe", "Hand glazed", "Lead-free"],
  },
  {
    slug: "non-stick-deep-pan",
    name: "Non-stick Deep Frying Pan",
    category: "kitchenware",
    price: 16800,
    oldPrice: 19500,
    images: [photo("1584269600464-37b1b58a9fe7")],
    rating: 4.5,
    reviews: 47,
    inStock: true,
    short: "28cm deep pan for frying, sautéing and fried rice.",
    description: "A 28cm deep pan with a durable non-stick coating and a stay-cool handle — ideal for fried rice, stir-fries and sauces.",
    highlights: ["28cm diameter", "PFOA-free coating", "Stay-cool handle", "Induction ready"],
  },
  {
    slug: "insulated-steel-bottle",
    name: "Insulated Steel Water Bottle",
    category: "kitchenware",
    price: 7500,
    images: [photo("1602143407151-7111542de6e8")],
    rating: 4.7,
    reviews: 55,
    inStock: true,
    short: "750ml bottle — cold for 24h, hot for 12h.",
    description: "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12. Matte, sweat-free finish.",
    highlights: ["750ml", "Leak-proof lid", "BPA free", "Sweat-free finish"],
  },

  // Home appliances
  {
    slug: "retro-refrigerator",
    name: "Retro Double-Door Refrigerator",
    category: "home-appliances",
    price: 485000,
    oldPrice: 520000,
    images: [photo("1571175443880-49e1d25b2bc5")],
    rating: 4.8,
    reviews: 14,
    badge: "Hot",
    featured: true,
    inStock: true,
    short: "Energy-efficient 300L fridge with vintage styling.",
    description:
      "Statement styling meets modern efficiency. 300L capacity, frost-free cooling and low-voltage start-up for unstable power supply.",
    highlights: ["300L capacity", "Frost-free", "Low-voltage start", "2-year warranty"],
  },
  {
    slug: "front-load-washing-machine",
    name: "Front-Load Washing Machine 8kg",
    category: "home-appliances",
    price: 395000,
    images: [photo("1626806787461-102c1bfaaea1")],
    rating: 4.7,
    reviews: 22,
    featured: true,
    inStock: true,
    short: "8kg inverter washer with 15 wash programmes.",
    description: "Quiet inverter motor, 15 programmes and a quick-wash cycle that finishes in 15 minutes.",
    highlights: ["8kg load", "Inverter motor", "1200rpm spin", "2-year warranty"],
  },
  {
    slug: "countertop-microwave",
    name: "Countertop Microwave 25L",
    category: "home-appliances",
    price: 98000,
    oldPrice: 115000,
    images: [photo("1585659722983-3a675dabf23d")],
    rating: 4.5,
    reviews: 31,
    inStock: true,
    short: "25L microwave with grill and auto-cook menus.",
    description: "Reheat, defrost and grill with 10 power levels and 8 one-touch auto-cook menus.",
    highlights: ["25 litres", "Grill function", "8 auto menus", "Child lock"],
  },
  {
    slug: "high-speed-blender",
    name: "High-Speed Blender 1.5L",
    category: "home-appliances",
    price: 42000,
    images: [photo("1585515320310-259814833e62")],
    rating: 4.6,
    reviews: 58,
    badge: "Bestseller",
    inStock: true,
    short: "Crushes pepper, ice and smoothies in seconds.",
    description: "A powerful 1200W blender with a tough glass jar — perfect for pepper, tomato blends and smoothies.",
    highlights: ["1200W motor", "1.5L glass jar", "Ice-crush setting", "Stainless blades"],
  },
  {
    slug: "smart-led-tv-55",
    name: 'Smart LED TV 55"',
    category: "home-appliances",
    price: 420000,
    oldPrice: 465000,
    images: [photo("1593359677879-a4bb92f829d1")],
    rating: 4.7,
    reviews: 18,
    inStock: true,
    short: "4K UHD smart TV with built-in streaming apps.",
    description: "Stunning 4K picture, built-in streaming apps, screen mirroring and surge protection.",
    highlights: ["4K UHD", "Smart apps", "Surge protection", "Wall mount included"],
  },
  {
    slug: "coffee-station",
    name: "Coffee & Espresso Station",
    category: "home-appliances",
    price: 165000,
    images: [photo("1570222094114-d054a817e56b")],
    rating: 4.6,
    reviews: 7,
    inStock: false,
    short: "Grinder and drip brewer for café-style coffee.",
    description: "A burr grinder paired with a programmable drip brewer — café-quality coffee at home.",
    highlights: ["Burr grinder", "1.25L carafe", "Programmable timer", "Keep-warm plate"],
  },

  // Home & living
  {
    slug: "velvet-three-seater-sofa",
    name: "Velvet 3-Seater Sofa",
    category: "home-living",
    price: 620000,
    oldPrice: 690000,
    images: [photo("1555041469-a586c61ea9bc")],
    rating: 4.9,
    reviews: 11,
    badge: "Limited",
    featured: true,
    inStock: true,
    short: "Emerald velvet sofa with solid wood legs.",
    description: "Deep seats, plush cushions and rich emerald velvet on solid hardwood legs. Delivered and assembled in Lagos.",
    highlights: ["Seats 3", "Solid hardwood frame", "Stain-resistant velvet", "Free assembly (Lagos)"],
  },
  {
    slug: "upholstered-dining-chair",
    name: "Upholstered Dining Chair",
    category: "home-living",
    price: 55000,
    images: [photo("1598300042247-d088f8ab3a91")],
    rating: 4.6,
    reviews: 15,
    inStock: true,
    short: "Curved-back fabric chair with oak legs.",
    description: "A curved-back dining chair in soft grey fabric with natural oak legs. Sold individually.",
    highlights: ["Oak legs", "Curved backrest", "Easy-clean fabric", "Sold singly"],
  },
  {
    slug: "tufted-accent-chair",
    name: "Tufted Accent Chair",
    category: "home-living",
    price: 85000,
    images: [photo("1567538096630-e0c55bd6374c")],
    rating: 4.7,
    reviews: 8,
    badge: "New",
    inStock: true,
    short: "Button-tufted ivory chair with carved legs.",
    description: "A button-tufted accent chair in ivory upholstery with sculpted white legs — elegant for bedrooms and lounges.",
    highlights: ["Button tufting", "Carved legs", "Ivory upholstery", "Compact footprint"],
  },
  {
    slug: "luxury-bedding-set",
    name: "Luxury Bedding Set",
    category: "home-living",
    price: 68000,
    oldPrice: 79000,
    images: [photo("1505693416388-ac5ce068fe85")],
    rating: 4.8,
    reviews: 34,
    featured: true,
    inStock: true,
    short: "Duvet, sheets and 4 pillowcases in soft grey.",
    description: "Hotel-style comfort at home: duvet cover, fitted sheet and four pillowcases in a soft, breathable weave.",
    highlights: ["6-piece set", "Breathable weave", "Fits 6×6 bed", "Machine washable"],
  },
  {
    slug: "minimal-wall-clock",
    name: "Minimal Wall Clock",
    category: "home-living",
    price: 14000,
    images: [photo("1563861826100-9cb868fdbe1c")],
    rating: 4.4,
    reviews: 20,
    inStock: true,
    short: "Silent-sweep 30cm clock in black frame.",
    description: "A clean, easy-to-read 30cm wall clock with a silent sweep movement.",
    highlights: ["30cm diameter", "Silent sweep", "AA battery", "Metal frame"],
  },
  {
    slug: "pendant-ceiling-light",
    name: "Pendant Ceiling Light",
    category: "home-living",
    price: 22000,
    images: [photo("1565814329452-e1efa11c5b89")],
    rating: 4.5,
    reviews: 13,
    inStock: true,
    short: "Matte dome pendant for kitchens and dining.",
    description: "A matte dome pendant that casts warm, focused light over kitchen islands and dining tables.",
    highlights: ["E27 fitting", "Adjustable cord", "Matte finish", "Bulb not included"],
  },

  // Beauty & care
  {
    slug: "botanical-face-serum",
    name: "Botanical Face Serum",
    category: "beauty-care",
    price: 9800,
    images: [photo("1608571423902-eed4a5ad8108")],
    rating: 4.6,
    reviews: 41,
    badge: "New",
    inStock: true,
    short: "Lightweight daily serum with natural oils.",
    description: "A lightweight serum blended with botanical oils to hydrate and brighten. Suitable for all skin types.",
    highlights: ["30ml", "All skin types", "Fragrance-free", "Cruelty-free"],
  },

  // Essentials
  {
    slug: "premium-long-grain-rice",
    name: "Premium Long-Grain Rice 25kg",
    category: "essentials",
    price: 78000,
    oldPrice: 84000,
    images: [photo("1586201375761-83865001e31c")],
    rating: 4.8,
    reviews: 96,
    badge: "Bestseller",
    featured: true,
    inStock: true,
    short: "Stone-free, parboiled long-grain rice.",
    description: "Clean, stone-free parboiled long-grain rice that cooks fluffy every time. Wholesale pricing available.",
    highlights: ["25kg bag", "Stone-free", "Parboiled", "Bulk discounts"],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category: CategorySlug) {
  return products.filter((p) => p.category === category);
}

export function relatedProducts(product: Product, limit = 4) {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const others = products.filter((p) => p.category !== product.category && p.featured);
  return [...same, ...others].slice(0, limit);
}

export const dealProducts = products.filter((p) => p.oldPrice);
